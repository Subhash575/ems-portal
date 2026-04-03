"use client"; // This MUST be the first line

import Navbar from "@/components/Navbar";
import { useEffect, useState } from "react";

export default function AdminLayout({ children }) {
  const [userName, setUserName] = useState("Admin");

  useEffect(() => {
    // Get the actual admin name from localStorage
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser) {
      setUserName(savedUser.name);
    }
  }, []);

  return (
    <section className="min-h-screen bg-slate-50">
      {/* The Navbar stays at the top of every admin page */}
      <Navbar userName={userName} />

      {/* The 'children' is where your AdminDashboard (page.js) will appear */}
      <main>{children}</main>
    </section>
  );
}
