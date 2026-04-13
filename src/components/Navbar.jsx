"use client"; // এটি ক্লায়েন্ট কম্পোনেন্ট হতে হবে কারণ আমরা active path চেক করব
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();

  // স্টাইল ডিক্লেয়ার করা হলো
  const activeStyle = "text-green-500 font-bold border-b-2 border-green-500";
  const normalStyle = "text-gray-600 hover:text-green-500 transition-all";

  const links = (
    <>
      <li>
        <Link
          href="/foods"
          className={pathname === "/foods" ? activeStyle : normalStyle}
        >
          All Foods
        </Link>
      </li>
      <li>
        <Link
          href="/todos"
          className={pathname === "/todos" ? activeStyle : normalStyle}
        >
          To-Dos
        </Link>
      </li>
      <li>
        <Link
          href="/header"
          className={pathname === "/header" ? activeStyle : normalStyle}
        >
          Header
        </Link>
      </li>
      <li>
        <Link
          href="/posts"
          className={pathname === "/posts" ? activeStyle : normalStyle}
        >
          Posts
        </Link>
      </li>
      <li>
        <Link href="/foods?category=Salad" className={normalStyle}>
          Salads
        </Link>
      </li>
      <li>
        <Link href="/foods?category=Pizza" className={normalStyle}>
          Pizza
        </Link>
      </li>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-md px-4 md:px-12 sticky top-0 z-50">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <Link href="/" className="text-2xl font-black text-green-600">
          FOODIEZ
        </Link>
      </div>
      <div className="navbar-center md:hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-6">{links}</ul>
      </div>
      <div className="navbar-end">
        <button className="btn btn-success btn-sm text-white">Login</button>
      </div>
    </div>
  );
};

export default Navbar;
