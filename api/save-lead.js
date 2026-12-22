import { getPool } from "./_lib/db.js";
import { readJsonBody, setCorsHeaders } from "./_lib/auth.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
    const name = String(input?.name || "").trim();
    const email = String(input?.email || "").trim();
    const phone = String(input?.phone || "").trim();
    const company = String(input?.company || "").trim();
    const message = String(input?.message || "").trim();

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and message are required",
      });
    }

    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format",
      });
    }

    const pool = getPool();
    const result = await pool.query(
      `INSERT INTO public.leads (name, email, phone, company, message, status)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id`,
      [
        name.slice(0, 255),
        email.slice(0, 255),
        phone ? phone.slice(0, 30) : null,
        company ? company.slice(0, 255) : null,
        message,
        "new",
      ]
    );

    return res.status(201).json({
      success: true,
      message: "Lead saved successfully",
      id: result.rows[0].id,
    });
  } catch (error) {
    console.error("save-lead error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error saving lead",
    });
  }
}
