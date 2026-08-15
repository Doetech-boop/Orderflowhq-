import { logOrderToSheet, sendWhatsAppReply, parseOrderMessage } from "../lib/orderLogic.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const messageText = req.body?.data?.text || req.body?.text || "";
    const fromNumber = req.body?.data?.from || req.body?.from || "";

    if (!messageText || !fromNumber) {
      console.log("Unrecognized payload shape:", JSON.stringify(req.body));
      return res.status(200).json({ ok: true, note: "logged for inspection" });
    }

    const order = parseOrderMessage(messageText);

    await logOrderToSheet({
      name: fromNumber,
      item: order.item,
      amount: order.amount,
      source: "WhatsApp",
    });

    await sendWhatsAppReply({
      to: fromNumber,
      message: `Got your order for "${order.item}" — we'll confirm the price and follow up shortly!`,
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("WhatsApp webhook error:", err);
    return res.status(500).json({ error: "Internal error" });
  }
      }
