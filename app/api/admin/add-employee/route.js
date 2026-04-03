// Here we create the new employee
import { pool } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { name, password, role } = await req.json();

    // Insert the new user into the MySQL table
    const [result] = await pool.query(
      "INSERT INTO users (name, password, role) VALUES (?, ?, ?)",
      [name, password, role || "employee"]
    );

    return NextResponse.json({
      message: "Employee added successfully",
      userId: result.insertId,
    });
  } catch (error) {
    // Check if user already exists (Unique constraint in SQL)
    if (error.code === "ER_DUP_ENTRY") {
      return NextResponse.json(
        { message: "Username already exists" },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { message: "Database error", error: error.message },
      { status: 500 }
    );
  }
}
