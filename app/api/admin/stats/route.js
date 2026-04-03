import { pool } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // This runs 3 queries at once to get your dashboard numbers
    const [rows] = await pool.query(`
      SELECT 
        (SELECT COUNT(*) FROM users WHERE role = 'employee') as totalEmployees,
        (SELECT COUNT(*) FROM requests WHERE status = 'pending') as pendingRequests,
        (SELECT COUNT(*) FROM requests WHERE status = 'accepted') as approvedTotal
    `);

    return NextResponse.json(rows[0]);
  } catch (error) {
    return NextResponse.json(
      { message: "Stats fetch failed", error: error.message },
      { status: 500 }
    );
  }
}
