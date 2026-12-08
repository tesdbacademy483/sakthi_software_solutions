import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Footer from "./Footer.jsx";
import FloatingCall from "./FloatingCall.jsx";
import Navbar from "./Navbar.jsx";

export default function PublicLayout() {
  const { pathname, hash } = useLocation();

  // Scroll to the section named in the address, or to the top on a new page.
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);

  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <FloatingCall />
    </>
  );
}
