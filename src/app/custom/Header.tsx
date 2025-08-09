"use client";
import { Button } from "@/components/ui/button";
import { signIn, signOut, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
// import Logo from "../../images/logo.svg";

const Header = () => {
  return (
    <div className="p-3 shadow-sm flex justify-between items-center px-5 ">
      <Link href="/">
        {/* <img src={Logo.src} /> */}
        <h2 className="font-bold text-xl">Travel With MRDJ</h2>
      </Link>
      <div className="flex gap-5">
        <NavLinks />
        <AuthStatus />
      </div>
    </div>
  );
};

const NavLinks = () => {
  const { status } = useSession();

  const links = [
    { label: "My Trips", href: "/my-trips" },
    { label: "Create Trip", href: "/create-trip" },

    // { label: "Tracking", href: "/tracking" },
  ];

  if (status === "loading")
    return <AiOutlineLoading3Quarters className="h-7 w-7 animate-spin" />;
  else if (status === "authenticated")
    return (
      <>
        <ul className="flex space-x-6">
          {links.map((item, index) => {
            return (
              // <li key={item.href} style={{ fontSize: "15px" }}>
              //   <Link
              //     className={classnames({
              //       "nav-link": true,
              //       "!text-zinc-900": currentPath === item.href,
              //     })}
              //     href={item.href}
              //   >
              //     {item.label}
              //   </Link>
              // </li>
              <div className="flex" key={index}>
                <div>
                  {/* <Link className="nav-link" href="/api/auth/signin/google">
                Log in
              </Link> */}
                  <Link href={`${item.href}`}>
                    <Button variant="link" className="nav-link cursor-pointer">
                      {item.label}
                    </Button>
                  </Link>
                </div>
              </div>
            );
          })}
        </ul>
      </>
    );
};

const AuthStatus = () => {
  const { status, data: session } = useSession();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setIsDropdownOpen((prev) => !prev);
  };

  if (status === "loading")
    return <AiOutlineLoading3Quarters className="h-7 w-7 animate-spin" />;
  if (status === "unauthenticated") {
    return (
      <div className="flex">
        <div>
          {/* <Link className="nav-link" href="/api/auth/signin/google">
          Log in
        </Link> */}
          <Button
            className="nav-link cursor-pointer"
            onClick={() => signIn("google")}
          >
            Log In
          </Button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="relative">
        {/* Avatar Button */}
        <Image
          // id="avatarButton"
          className="w-10 h-10 rounded-full cursor-pointer"
          width={10}
          height={10}
          src={`${session?.user.image}`}
          alt="Avatar"
          onClick={toggleDropdown}
        />

        {/* Dropdown Menu */}
        {isDropdownOpen && (
          <div
            id="userDropdown"
            className="absolute right-0 z-10 bg-white divide-y divide-gray-100 rounded-lg shadow w-44 dark:bg-gray-700 dark:divide-gray-600"
          >
            <div className="px-4 py-3 text-sm text-gray-900 dark:text-white">
              <div>{session?.user.name}</div>
              <div className="font-medium truncate">{session?.user.email}</div>
            </div>

            <div className="py-1">
              <div
                onClick={() => signOut()}
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white cursor-pointer"
              >
                Sign out
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Header;
