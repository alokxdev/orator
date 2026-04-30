import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import { useState } from "react";
import Sidenav from "./Sidenav";

export default function Layout() {
  const [isSidebar, setSidebar] = useState(true);

  const handleNavClick = () => {
    setSidebar((p) => !p);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar changeLayout={handleNavClick} />

      {/* 1. Added 'flex' and 'relative' to main. 
          2. 'pt-[64px]' ensures content starts below your fixed navbar.
      */}
      <main className="flex-1 w-full flex pt-[64px]">
        {/* SIDEBAR AREA */}
        {isSidebar && (
          <aside className="w-64 border-r border-gray-100 hidden lg:block sticky top-[64px] h-[calc(100vh-64px)]">
            {<Sidenav />}
          </aside>
        )}

        {/* FEED / CONTENT AREA */}
        <section className="flex-1">
          <Outlet />
        </section>
      </main>
    </div>
  );
}
