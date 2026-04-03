import { NextResponse } from "next/server";
// Your MySQL connection
// import db from "@/lib/db";
import { pool as db } from "@/lib/db"; // Fix: Import the named "pool" and call it "db"
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const employeeId = searchParams.get("employeeId");

  try {
    let query = "SELECT * FROM requests";
    let values = [];

    // If an ID is provided, filter the results
    if (employeeId) {
      query += " WHERE user_id = ?";
      values = [employeeId];
    }

    const [rows] = await db.execute(query, values);

    // CRITICAL: Always return an array, even if empty
    return NextResponse.json(Array.isArray(rows) ? rows : []);
  } catch (error) {
    console.error("Database Error:", error);
    // Return an empty array even on error so the frontend doesn't break
    return NextResponse.json([], { status: 500 });
  }
}
