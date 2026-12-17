// The Flask prediction API: your own machine while developing, Render when deployed.
const API_URL = import.meta.env.DEV ? 'http://127.0.0.1:5000' : 'https://ipl-ai-engine.onrender.com';

// Returns the predicted price in crore, or throws with the reason.
export async function predictPrice(player) {
  const res = await fetch(`${API_URL}/predict`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(player)
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.error);
  return data.price_cr;
}
