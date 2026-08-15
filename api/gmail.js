import { logOrderToSheet, sendGmailReply, parseOrderMessage } from "../lib/orderLogic.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const messageText = req.body?.data?.body || req.body?.body || "";
    const fromEmail = req.body?.data?.sender || req.body?.from || "";
    const subject = req.body?.data?.subject || "";

    if (!messageText || !fromEmail) {
      console.log("Unrecognized payload shape:", JSON.stringify(req.body));
      return res.status(200).json({ ok: true, note: "logged for inspection" });
    }

    const order = parseOrderMessage(messageText);

    await logOrderToSheet({
      name: fromEmail,
      item: order.item,
      amount: order.amount,
      source: "Gmail",
    });

    await sendGmailReply({
      to: fromEmail,
      subject: `Re: ${subject}`,
      message: `Got your order for "${order.item}" — we'll confirm the price and follow up shortly!`,
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Gmail webhook error:", err);
    return res.status(500).json({ error: "Internal error" });
  }
}
