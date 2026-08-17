import { composio, OWNER_USER_ID } from "../lib/composio.js";

export default async function handler(req, res) {
  try {
    const trigger = await composio.triggers.create(OWNER_USER_ID, "GMAIL_NEW_GMAIL_MESSAGE", {
      triggerConfig: { interval: 1, labelids: "INBOX" },
    });

    return res.status(200).json({
      ok: true,
      message: "Trigger created successfully!",
      trigger,
    });
  } catch (err) {
    console.error("Setup trigger error:", err);
    return res.status(500).json({
      ok: false,
      error: err.message || "Unknown error",
    });
  }
}
