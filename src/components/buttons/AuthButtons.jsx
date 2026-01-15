"use client";

import Link from "next/link";
import LoginButton from "./LoginButton";
import { signOut, useSession } from "next-auth/react";
import { FaUser, FaSignOutAlt } from "react-icons/fa";

const AuthButtons = () => {
  const session = useSession();
  return (
    <div>
      <div className="flex gap-3">
        {session.status == "authenticated" ? (
          <>
            <Link href="/profile" className="btn btn-primary btn-outline">
              <FaUser />
              <span className="hidden sm:inline">Profile</span>
            </Link>
            <button className="btn btn-primary btn-outline" onClick={() => signOut()}>
              <FaSignOutAlt />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </>
        ) : (
          <>
            <LoginButton />
            <Link href={"/register"} className="btn btn-primary btn-outline">
              Register
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default AuthButtons;
