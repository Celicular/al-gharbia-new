import { getPool } from "./_lib/db.js";
import { setCorsHeaders, verifySessionToken } from "./_lib/auth.js";

export default async function handler(req, res) {
  setCorsHeaders(res, "GET");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "GET") {
    return res
      .status(405)
      .json({ success: false, message: "Method not allowed" });
  }

  try {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7).trim()
      : "";

    if (!token) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized" });
    }

    const pool = getPool();
    const adminResult = await pool.query(
      `SELECT password_hash FROM public.admin_users WHERE username = $1 LIMIT 1`,
      ["admin"]
    );

    if (adminResult.rows.length === 0) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized" });
    }

    const payload = verifySessionToken(
      token,
      adminResult.rows[0].password_hash
    );

    if (!payload) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid or expired session" });
    }

    const result = await pool.query(
      `SELECT id, name, email, phone, company, message, status, created_at, updated_at
       FROM public.leads
       ORDER BY created_at DESC
       LIMIT 1000`
    );

    return res.status(200).json({
      success: true,
      message: "Leads retrieved successfully",
      count: result.rows.length,
      leads: result.rows,
    });
  } catch (error) {
    console.error("get-leads error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error retrieving leads",
    });
  }
}
