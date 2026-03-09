export function getJudge0LangId(lang) {
  const languageMap = {
    PYTHON: 71,
    JAVA: 62,
    CPP: 54,
    JAVASCRIPT: 63,
    GO: 60,
  };
  return languageMap[lang.toUpperCase()];
}
export async function submitBatch(submission) {
  const { data } = await axios.post(
    `${process.env.JUDGE0_API_URL}/submissions/batch?base64_encoded=false`,
    submission,
  );
  console.log('batch submission response', data);
  return data;
}
export async function pollBatchResults(tokens) {
  while (true) {
    const { data } = await axios.get(`${process.env.JUDGE0_API_URL}/submissions/batch`, {
      params: {
        tokens: tokens.join(','),
        base64_encoded: false,
      },
    });
    console.log(data);
    const results = data.submissions;
    const isAllDone = results.every((r) => r.status.id !== 1 && r.status.id !== 2);
    if (isAllDone) {
      return results;
    }
    //   create some wait time to prevent ddos on our backend.
    await sleep(1000);
  }
}
