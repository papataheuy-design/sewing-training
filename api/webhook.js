// api/webhook.js - Webhook Messenger Sewing Training
// Token ini harus SAMA PERSIS dengan di Sheet + di Facebook
const VERIFY_TOKEN = "SEWING_TRAINING_2026";

export default async function handler(req, res) {
  // 1. Facebook cek token waktu kaka klik Verify
  if (req.method === "GET") {
    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];

    if (mode === "subscribe" && token === VERIFY_TOKEN) {
      return res.status(200).send(challenge);
    }
    return res.status(403).send("Verify token salah");
  }

  // 2. Facebook kirim pesan masuk dari Messenger
  if (req.method === "POST") {
    console.log("Pesan masuk:", JSON.stringify(req.body));
    return res.status(200).send("EVENT_RECEIVED");
  }

  return res.status(405).send("Method tidak diizinkan");
}
