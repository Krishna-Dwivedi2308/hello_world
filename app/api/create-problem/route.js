import { UserRole } from '@/lib/generated/prisma/enums';
import { pollBatchResults } from '@/lib/judge-0';
import { currentUserRole, getCurrentUser } from '@/modules/auth/actions';
import { currentUser } from '@clerk/nextjs/dist/types/server';
import { NextResponse } from 'next/server';

export async function POST(req, res) {
  // get all the field form the client side
  // basic validations
  // run a loop for each language---> number of testcases
  // get judge-0 lang id for the current language
  // prepare judge 0 submissions for all testcases
  // submit all test cases in one batch
  // extract tokens from responses
  //  save the problem to db if all test cases pass
  try {
    const userRole = await currentUserRole();
    const user = await getCurrentUser(); //the user id extracted from the clerk id .
    if (!(userRole === UserRole.ADMIN)) {
      return NextResponse.json({ error: 'Unauthroized' }, { status: 401 });
    }
    const body = await req.json();
    const {
      title,
      description,
      difficulty,
      tags,
      examples,
      constraints,
      testCases,
      codeSnippets,
      referenceSolution,
    } = body;

    // some basic validation
    if (
      !title ||
      !description ||
      !difficulty ||
      !testCases ||
      !codeSnippets ||
      !referenceSolution
    ) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    // validate test cases
    if (!Array.isArray(testCases) || testCases.length === 0) {
      return NextResponse.json({ error: 'At least one test case required' }, { status: 400 });
    }
    //   validate  reference solutions
    if (!referenceSolution || typeof referenceSolution !== 'object') {
      return NextResponse.json(
        {
          error: 'Reference solutions must be provided for all supported languages',
        },
        { status: 400 },
      );
    }

    // every referebceSolution will have a language and solutionCode
    for (const [language, solutionCode] of Object.entries(referenceSolution)) {
      // get judge-0 lang id for the current language
      const languageId = getJudge0LangId(language);
      if (!languageId) {
        return NextResponse.json(
          { error: `Language ${language} is not supported` },
          { status: 400 },
        );
      }
      // prepare judge 0 submissions for all testcases
      const submissions = testCases.map((input, output) => ({
        source_code: solutionCode,
        language_id: languageId,
        stdin: input,
        expected_output: output,
      }));
      // submit all test cases in one batch - to save our api requests
      const submissionResults = await submitBatch(submissions);
      // the above response will have tokens and some data as well - we have to extract them
      const tokens = submissionResults.map((result) => result.token);
      // poll the batch results-to get their statuses
      const results = await pollBatchResults(tokens);
      for (let i = 0; i < results.length; i++) {
        const result = results[i];
        if (result.status.id !== 3) {
          return NextResponse.json(
            {
              error: `Validation failed for ${language}`,
              testCase: {
                input: submissions[i].stdin,
                expected_output: submissions[i].expected_output,
                actualOutput: result.stdout,
                error: result.stderr || result.compile_output,
              },
              details: results,
            },
            { status: 400 },
          );
        }
      }
    }
    // save to db once all testcases pass
    const newProblem = await db.problem.create({
      data: {
        title,
        description,
        difficulty,
        tags,
        examples,
        constraints,
        testCases,
        codeSnippets,
        referenceSolution,
        userId: user.id,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Problem cerated successfully',
        data: newProblem,
      },
      { status: 201 },
    );
  } catch (error) {
    console.log('Database error', error);
    return NextResponse.json(
      { error: 'Failed to save problem to create database' },
      { status: 500 },
    );
  }
}
