// Submit leave/expense API
import { pool } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    // 1. Destructure leaveDuration from the incoming request
    const {
      userId,
      type,
      category,
      title,
      description,
      amount,
      leaveDuration,
    } = await req.json();

    // 2. Updated SQL query to include the leave_duration column
    const [result] = await pool.query(
      `INSERT INTO requests (user_id, type, category, title, description, amount, leave_duration, status) 
       VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')`,
      [
        userId,
        type,
        type === "leave" ? "none" : category,
        title,
        description,
        type === "leave" ? 0 : amount,
        type === "leave" ? leaveDuration : null, // 3. Save duration for leave, null for others
      ]
    );

    return NextResponse.json({ message: "Request submitted successfully!" });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { message: "Failed to submit request", error: error.message },
      { status: 500 }
    );
  }
}
