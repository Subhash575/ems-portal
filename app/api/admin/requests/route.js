import { pool } from "@/lib/db";
import { NextResponse } from "next/server";

// 1. GET: Fetch all pending requests with User IDs and Leave Duration
export async function GET() {
  try {
    // 🟢 ADDED: r.user_id (for reset password) and r.leave_duration (for UI badges)
    const [rows] = await pool.query(`
      SELECT 
        r.id, 
        r.user_id,
        r.title, 
        r.type, 
        r.leave_duration,
        r.amount, 
        r.status, 
        r.applied_at,
        u.name AS employee_name
      FROM requests r
      LEFT JOIN users u ON r.user_id = u.id
      WHERE r.status = 'pending'
      ORDER BY r.applied_at DESC
    `);

    return NextResponse.json(rows);
  } catch (error) {
    console.error("Database Error:", error);
    return NextResponse.json(
      { message: "Failed to fetch requests", error: error.message },
      { status: 500 }
    );
  }
}

// 2. PATCH: Update the status (Accept/Reject)
export async function PATCH(req) {
  try {
    const { requestId, status } = await req.json();

    // Update the specific request in the database
    const [result] = await pool.query(
      "UPDATE requests SET status = ? WHERE id = ?",
      [status, requestId]
    );

    if (result.affectedRows === 0) {
      return NextResponse.json(
        { message: "Request not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: `Request ${status} successfully` });
  } catch (error) {
    console.error("Update Error:", error);
    return NextResponse.json(
      { message: "Failed to update status", error: error.message },
      { status: 500 }
    );
  }
}
