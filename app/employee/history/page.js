// "use client";
// import { useState, useEffect } from "react";
// import { useSearchParams } from "next/navigation";
// import {
//   Table,
//   TableHeader,
//   TableRow,
//   TableHead,
//   TableBody,
//   TableCell,
// } from "@/components/ui/table";
// import { Badge } from "@/components/ui/badge";

// export default function EmployeeHistory() {
//   const [history, setHistory] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // For now, we hardcode ID 101. Later, this comes from Login/Auth.
//   const loggedInEmployeeId = 4;

//   useEffect(() => {
//     fetch(`/api/requests?employeeId=${loggedInEmployeeId}`)
//       .then((res) => res.json())
//       .then((data) => {
//         // 1. Log the data to the browser console (Press F12 to see it)
//         console.log("Fetched Data:", data);

//         // 2. Check if data is an array before setting it
//         if (Array.isArray(data)) {
//           setHistory(data);
//         } else {
//           console.error(
//             "API Error: Received an object instead of an array",
//             data
//           );
//           setHistory([]); // Set to empty array so .map() doesn't crash
//         }

//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Fetch failed:", err);
//         setHistory([]);
//         setLoading(false);
//       });
//   }, []);

//   const getStatusColor = (status) => {
//     if (status === "Approved") return "bg-green-500";
//     if (status === "Rejected") return "bg-red-500";
//     return "bg-yellow-500"; // Pending
//   };

//   return (
//     <div className="p-8">
//       <h1 className="text-2xl font-bold mb-6">My Request History</h1>
//       <div className="border rounded-lg p-4 bg-white">
//         <Table>
//           <TableHeader>
//             <TableRow>
//               <TableHead>Date</TableHead>
//               <TableHead>Type</TableHead>
//               <TableHead>Title</TableHead>
//               <TableHead>Amount/Days</TableHead>
//               <TableHead>Status</TableHead>
//             </TableRow>
//           </TableHeader>
//           <TableBody>
//             {Array.isArray(history) && history.length > 0 ? (
//               history.map((req) => (
//                 <TableRow key={req.id}>
//                   <TableCell>
//                     {req.applied_at
//                       ? new Date(req.applied_at).toLocaleDateString()
//                       : "N/A"}
//                   </TableCell>
//                   <TableCell className="capitalize">{req.type}</TableCell>
//                   <TableCell>{req.title}</TableCell>
//                   <TableCell>{req.amount || req.days_count || "0"}</TableCell>
//                   <TableCell>
//                     <Badge className={getStatusColor(req.status)}>
//                       {req.status}
//                     </Badge>
//                   </TableCell>
//                 </TableRow>
//               ))
//             ) : (
//               <TableRow>
//                 <TableCell
//                   colSpan={5}
//                   className="text-center py-4 text-gray-500"
//                 >
//                   {loading ? "Loading your history..." : "No requests found."}
//                 </TableCell>
//               </TableRow>
//             )}
//           </TableBody>
//         </Table>
//         {history.length === 0 && !loading && (
//           <p className="text-center py-4 text-gray-500">No requests found.</p>
//         )}
//       </div>
//     </div>
//   );
// }

// "use client";
// import { useState, useEffect, Suspense } from "react";
// import { useSearchParams } from "next/navigation";
// import {
//   Table,
//   TableHeader,
//   TableRow,
//   TableHead,
//   TableBody,
//   TableCell,
// } from "@/components/ui/table";
// import { Badge } from "@/components/ui/badge";

// // 1. We move the logic into a sub-component to handle Suspense properly
// function HistoryContent() {
//   const searchParams = useSearchParams();
//   const userId = searchParams.get("id"); // Reads ?id=4 from URL

//   const [history, setHistory] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (!userId) {
//       setLoading(false);
//       return;
//     }

//     fetch(`/api/requests?employeeId=${userId}`)
//       .then((res) => res.json())
//       .then((data) => {
//         console.log("Fetched Data for User:", userId, data);
//         if (Array.isArray(data)) {
//           setHistory(data);
//         } else {
//           setHistory([]);
//         }
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Fetch failed:", err);
//         setHistory([]);
//         setLoading(false);
//       });
//   }, [userId]); // Re-fetches if the ID in URL changes

//   const getStatusColor = (status) => {
//     if (status === "Approved") return "bg-green-500 text-white";
//     if (status === "Rejected") return "bg-red-500 text-white";
//     return "bg-yellow-500 text-black";
//   };

//   return (
//     <div className="p-8">
//       <h1 className="text-2xl font-bold mb-6">
//         My Request History
//         {/* (User: {userId || "Not Found"}) */}
//       </h1>
//       <div className="border rounded-lg p-4 bg-white shadow-sm">
//         <Table>
//           <TableHeader>
//             <TableRow>
//               <TableHead>Date Applied</TableHead>
//               <TableHead>Type</TableHead>
//               <TableHead>Title</TableHead>
//               <TableHead>Details</TableHead>
//               <TableHead>Status</TableHead>
//             </TableRow>
//           </TableHeader>
//           <TableBody>
//             {history.length > 0 ? (
//               history.map((req) => (
//                 <TableRow key={req.id}>
//                   <TableCell>
//                     {req.applied_at
//                       ? new Date(req.applied_at).toLocaleDateString()
//                       : "N/A"}
//                   </TableCell>
//                   <TableCell className="capitalize">{req.type}</TableCell>
//                   <TableCell className="font-medium">{req.title}</TableCell>
//                   <TableCell>
//                     {req.type === "expense"
//                       ? `₹${req.amount}`
//                       : `${req.days_count} Days`}
//                   </TableCell>
//                   <TableCell>
//                     <Badge className={getStatusColor(req.status)}>
//                       {req.status}
//                     </Badge>
//                   </TableCell>
//                 </TableRow>
//               ))
//             ) : (
//               <TableRow>
//                 <TableCell
//                   colSpan={5}
//                   className="text-center py-10 text-gray-500"
//                 >
//                   {loading
//                     ? "Loading history..."
//                     : "No requests found for this account."}
//                 </TableCell>
//               </TableRow>
//             )}
//           </TableBody>
//         </Table>
//       </div>
//     </div>
//   );
// }

// // 2. Main Export wrapped in Suspense (Mandatory for useSearchParams in Next.js)
// export default function EmployeeHistory() {
//   return (
//     <Suspense
//       fallback={<div className="p-8 text-center">Loading Portal...</div>}
//     >
//       <HistoryContent />
//     </Suspense>
//   );
// }

"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

function HistoryContent() {
  const searchParams = useSearchParams();
  const userId = searchParams.get("id");

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    fetch(`/api/requests?employeeId=${userId}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setHistory(data);
        } else {
          setHistory([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch failed:", err);
        setHistory([]);
        setLoading(false);
      });
  }, [userId]);

  const getStatusColor = (status) => {
    const s = status?.toLowerCase();
    if (s === "approved") return "bg-green-500 text-white";
    if (s === "rejected") return "bg-red-500 text-white";
    return "bg-yellow-500 text-black";
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">My Request History</h1>
      <div className="border rounded-lg p-4 bg-white shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date Applied</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Details</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {history.length > 0 ? (
              history.map((req) => (
                <TableRow key={req.id}>
                  <TableCell>
                    {req.applied_at
                      ? new Date(req.applied_at).toLocaleDateString()
                      : "N/A"}
                  </TableCell>

                  {/* UPDATED TYPE COLUMN WITH DURATION BADGE */}
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      <span className="capitalize font-medium">{req.type}</span>
                      {req.type === "leave" && (
                        <span
                          className={`text-[10px] uppercase px-2 py-0.5 rounded-full w-fit font-bold border ${
                            req.leave_duration === "half-day"
                              ? "bg-blue-50 text-blue-700 border-blue-200"
                              : "bg-gray-50 text-gray-700 border-gray-200"
                          }`}
                        >
                          {req.leave_duration
                            ? req.leave_duration.replace("-", " ")
                            : "Full Day"}
                        </span>
                      )}
                    </div>
                  </TableCell>

                  <TableCell className="font-medium">{req.title}</TableCell>

                  {/* UPDATED DETAILS COLUMN FOR HALF-DAY LOGIC */}
                  <TableCell>
                    {req.type === "expense" ? (
                      `₹${req.amount}`
                    ) : (
                      <span className="font-mono">
                        {req.leave_duration === "half-day"
                          ? "HALF DAY"
                          : "FULL DAY"}
                      </span>
                    )}
                  </TableCell>

                  <TableCell>
                    <Badge className={getStatusColor(req.status)}>
                      {req.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="text-center py-10 text-gray-500"
                >
                  {loading
                    ? "Loading history..."
                    : "No requests found for this account."}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

export default function EmployeeHistory() {
  return (
    <Suspense
      fallback={<div className="p-8 text-center">Loading Portal...</div>}
    >
      <HistoryContent />
    </Suspense>
  );
}
