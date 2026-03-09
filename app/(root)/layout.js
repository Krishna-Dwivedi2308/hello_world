import { currentUserRole } from '@/modules/auth/actions';
import Header from '@/modules/home/components/header';
import React from 'react';

const Layout = async ({ children }) => {
  const userRole = await currentUserRole();
  return (
    <main className="flex max-h-screen min-h-screen flex-col">
      <Header userRole={userRole} />
      <div className="flex flex-1 flex-col px-4 pb-4">{children}</div>
    </main>
  );
};

export default Layout;
