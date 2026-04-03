// "use client"; // This MUST be the first line

// import Navbar from "@/components/Navbar";
// import { useEffect, useState } from "react";

// export default function AdminLayout({ children }) {
//   const [userName, setUserName] = useState("Admin");

//   useEffect(() => {
//     // Get the actual admin name from localStorage
//     const savedUser = JSON.parse(localStorage.getItem("user"));
//     if (savedUser) {
//       setUserName(savedUser.name);
//     }
//   }, []);

//   return (
//     <section className="min-h-screen bg-slate-50">
//       {/* The Navbar stays at the top of every admin page */}
//       <Navbar userName={userName} />

//       {/* The 'children' is where your AdminDashboard (page.js) will appear */}
//       <main>{children}</main>
//     </section>
//   );
// }

"use client";

import Navbar from "@/components/Navbar";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation"; // Import the router

export default function AdminLayout({ children }) {
  const [userName, setUserName] = useState("Admin");
  const [authorized, setAuthorized] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));

    // SECURITY CHECK: If not logged in OR not an admin, send to login page
    if (!savedUser || savedUser.role !== "admin") {
      router.push("/");
    } else {
      setUserName(savedUser.name);
      setAuthorized(true);
    }
  }, [router]);

  // Don't show anything until we confirm the user is an Admin
  if (!authorized) return null;

  return (
    <section className="min-h-screen bg-slate-50">
      <Navbar userName={userName} />
      <main>{children}</main>
    </section>
  );
}
