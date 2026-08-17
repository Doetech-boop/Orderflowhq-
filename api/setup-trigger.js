import { composio, OWNER_USER_ID } from "../lib/composio.js";

export default async function handler(req, res) {
  try {
    const existing = await composio.triggers.listActive({
      triggerNames: ["GMAIL_NEW_GMAIL_MESSAGE"],
      userIds: [OWNER_USER_ID],
    });

    if (existing?.items?.length > 0) {
      return res.status(200).json({
        ok: true,
        message: "Trigger already exists, nothing created.",
        triggerId: existing.items[0].id,
      });
    }

    const trigger = await composio.triggers.create({
      slug: "GMAIL_NEW_GMAIL_MESSAGE",
      userId: OWNER_USER_ID,
      triggerConfig: { interval: 1, labelids: "INBOX" },
    });

    return res.status(200).json({
      ok: true,
      message: "Trigger created successfully!",
      triggerId: trigger.triggerId,
    });
  } catch (err) {
    console.error("Setup trigger error:", err);
    return res.status(500).json({
      ok: false,
      error: err.message || "Unknown error",
    });
  }
        }
