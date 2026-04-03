// import { pool } from "@/lib/db";
// import { NextResponse } from "next/server";

// export async function GET() {
//   try {
//     // We try to fetch the admin user you just inserted
//     const [rows] = await pool.query("SELECT name, role FROM users");
//     return NextResponse.json({
//       message: "Successfully connected to MySQL!",
//       data: rows,
//     });
//   } catch (error) {
//     return NextResponse.json(
//       {
//         message: "Database connection failed",
//         error: error.message,
//       },
//       { status: 500 }
//     );
//   }
// }

import { pool } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // This simple query asks the database for the current time
    const [rows] = await pool.query("SELECT NOW() as currentTime");

    return NextResponse.json({
      status: "Connected",
      databaseTime: rows[0].currentTime,
      message: "Successfully connected to Aiven MySQL!",
    });
  } catch (error) {
    console.error("Database Connection Error:", error);
    return NextResponse.json(
      {
        status: "Error",
        message: "Failed to connect to the database",
        details: error.message,
      },
      { status: 500 }
    );
  }
}
