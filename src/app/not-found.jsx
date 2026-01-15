import Link from 'next/link';
import React from 'react';
import { BiSolidErrorAlt } from 'react-icons/bi';
const Error404= () => {
  return (
    <div className="flex flex-col min-h-screen justify-center items-center">
      <BiSolidErrorAlt className="text-9xl text-primary mb-4" />
      <h1 className="text-4xl font-bold text-black">404</h1>
      <p className="text-xl mt-2">Page Not Found</p>
      <Link href={'/'} className="mt-4 px-4 py-2 border-2 text-black rounded hover:bg-primary">Go Home</Link>
    </div>
  );
};

export default Error404;