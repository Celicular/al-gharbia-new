import { getPool } from "./_lib/db.js";
import {
  createSessionToken,
  readJsonBody,
  setCorsHeaders,
  verifyPassword,
} from "./_lib/auth.js";

export default async function handler(req, res) {
  setCorsHeaders(res, "POST");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res
      .status(405)
      .json({ success: false, message: "Method not allowed" });
  }

  try {
    const input = await readJsonBody(req);
    const password = String(input?.password || "");

    if (!password) {
      return res
        .status(400)
        .json({ success: false, message: "Password is required" });
    }

    const pool = getPool();
    const { rows } = await pool.query(
      `SELECT username, password_hash
       FROM public.admin_users
       WHERE username = $1
       LIMIT 1`,
      ["admin"]
    );

    if (rows.length === 0 || !verifyPassword(password, rows[0].password_hash)) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid password" });
    }

    const token = createSessionToken(rows[0].username, rows[0].password_hash);

    return res.status(200).json({
      success: true,
      token,
    });
  } catch (error) {
    console.error("admin-login error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error during login",
    });
  }
}
