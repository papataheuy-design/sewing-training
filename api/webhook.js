export default async function handler(req, res) {
  const VERIFY_TOKEN = process.env.VERIFY_TOKEN || "SEWING_TRAINING_2026";

  // 1. Buat verifikasi Facebook
  if (req.method === 'GET') {
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];
    if (mode === 'subscribe' && token === VERIFY_TOKEN) {
      return res.status(200).send(challenge);
    } else {
      return res.status(403).send('Verify token salah');
    }
  }

  // 2. Kalau ada chat masuk, terima aja dulu
  if (req.method === 'POST') {
    console.log('Pesan masuk:', JSON.stringify(req.body));
    return res.status(200).send('EVENT_RECEIVED');
  }

  return res.status(405).send('Method tidak diizinkan');
}
