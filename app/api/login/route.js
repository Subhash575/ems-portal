import { pool } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { name, password } = await req.json();

    // Query the database for a matching user
    const [rows] = await pool.query(
      "SELECT id, name, role FROM users WHERE name = ? AND password = ?",
      [name, password]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { message: "Invalid username or password" },
        { status: 401 }
      );
    }

    const user = rows[0];

    // Send back the user details (but NOT the password)
    return NextResponse.json({
      message: "Login successful",
      user: {
        id: user.id,
        name: user.name,
        role: user.role,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Error connecting to DB", error: error.message },
      { status: 500 }
    );
  }
}
