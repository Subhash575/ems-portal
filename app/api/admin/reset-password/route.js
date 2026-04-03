// import { pool as db } from "@/lib/db";
// import { NextResponse } from "next/server";

// export async function PATCH(req) {
//   try {
//     const { userId } = await req.json();

//     // In a real app, you might use a random string generator here
//     const temporaryPassword = "Password123";

//     const query = "UPDATE users SET password = ? WHERE id = ?";
//     await db.execute(query, [temporaryPassword, userId]);

//     return NextResponse.json({
//       message: "Password reset successful",
//       newPassword: temporaryPassword,
//     });
//   } catch (error) {
//     return NextResponse.json({ error: error.message }, { status: 500 });
//   }
// }

import { pool as db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function PATCH(req) {
  try {
    const { userId } = await req.json();

    // GENERATE A RANDOM 8-CHARACTER PASSWORD
    const temporaryPassword = Math.random().toString(36).slice(-8);

    const query = "UPDATE users SET password = ? WHERE id = ?";
    const [result] = await db.execute(query, [temporaryPassword, userId]);

    // Check if the user actually exists
    if (result.affectedRows === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({
      message: "Password reset successful",
      newPassword: temporaryPassword, // Admin sees this unique password
    });
  } catch (error) {
    console.error("Reset Error:", error);
    return NextResponse.json(
      { error: "Server error occurred" },
      { status: 500 }
    );
  }
}
