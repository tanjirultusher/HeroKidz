import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const Logo = () => {
  return (
    <Link href={"/"} className="flex items-center gap-1">
            <Image
                src={"/assets/logo.png"}
                alt="Logo"
                width={80}
                height={70}
            />
            <h2 className="text-xl font-bold"><span className='text-black'>Hero</span> <span className="text-primary">Kidz</span></h2>
    </Link>

  );
};

export default Logo;