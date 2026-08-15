import { composio, OWNER_USER_ID } from "./composio.js";

const SPREADSHEET_ID = process.env.GOOGLE_SHEET_ID;

export async function logOrderToSheet({ name, item, amount, source }) {
  const row = [name, item, amount, new Date().toISOString(), source];

  return composio.tools.execute("GOOGLESHEETS_BATCH_UPDATE", {
    userId: OWNER_USER_ID,
    arguments: {
      spreadsheet_id: SPREADSHEET_ID,
      sheet_name: "Orders",
      values: [row],
    },
  });
}

export async function sendWhatsAppReply({ to, message }) {
  return composio.tools.execute("WHATSAPP_SEND_MESSAGE", {
    userId: OWNER_USER_ID,
    arguments: {
      to,
      body: message,
    },
  });
}

export async function sendGmailReply({ to, subject, message }) {
  return composio.tools.execute("GMAIL_SEND_EMAIL", {
    userId: OWNER_USER_ID,
    arguments: {
      recipient_email: to,
      subject: subject || "Re: your order",
      body: message,
    },
  });
}

export function parseOrderMessage(text) {
  return {
    item: text.trim(),
    amount: "TBD",
  };
}
