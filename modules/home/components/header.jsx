import React from 'react';
import { Show, SignInButton, UserButton } from '@clerk/nextjs';
import Image from 'next/image';
import Link from 'next/link';
import ModeToggle from '@/components/ui/mode-toggle';
import { UserRole } from '@/lib/generated/prisma/enums';

const navLinkClass =
  'rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground';

const Header = ({ userRole }) => {
  return (
    <header className="border-border/80 bg-background/90 text-foreground supports-backdrop-filter:bg-background/75 sticky top-0 z-50 border-b backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center gap-3 px-4 sm:px-6">
        <Link href="/" className="hover:bg-accent shrink-0 rounded-md p-1 transition-colors">
          <Image src="/logonew.png" alt="logo" width={150} height={150} priority />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <Link href="/problems" className={navLinkClass}>
            Problems
          </Link>
          <Link href="/problems" className={navLinkClass}>
            About
          </Link>
          <Link href="/problems" className={navLinkClass}>
            Profile
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <ModeToggle />

          <Show when="signed-in">
            <div className="flex items-center gap-2">
              {userRole && userRole === UserRole.ADMIN && (
                <Link
                  href="/create-problem"
                  className="border-border bg-background text-foreground hover:bg-accent hover:text-accent-foreground hidden rounded-md border px-3 py-2 text-sm font-medium shadow-xs transition-colors sm:inline-flex"
                >
                  Create Problem
                </Link>
              )}
              <span className="ring-primary/70 ring-offset-background inline-flex h-9 w-9 items-center justify-center rounded-full ring-2 ring-offset-2">
                <UserButton />
              </span>
            </div>
          </Show>

          <Show when="signed-out">
            <SignInButton className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex h-9 items-center rounded-md px-3 text-sm font-semibold shadow-sm transition-colors" />
          </Show>
        </div>
      </div>
    </header>
  );
};

export default Header;
