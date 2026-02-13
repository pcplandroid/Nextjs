import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <aside>
      <nav>
        <Link href={"/dashboard"}>Dashboard</Link>
        <Link href={"/dashboard/users"}>Users</Link>
        <Link href={"/dashboard/settings"}>Settings</Link>
      </nav>
    </aside>
  );
};

export default page;
