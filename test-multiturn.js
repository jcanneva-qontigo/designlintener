// Debug: send 2 messages in the SAME conversation to see what happens
require('dotenv').config();
const axios = require('axios');
const DL = 'https://europe.directline.botframework.com/v3/directline';
const SECRET = process.env.COPILOT_STUDIO_API_KEY;

const MSG1 = 'Review this HTML for design system compliance. Return JSON.\n--- test.html ---\n<button style="color:red">Click</button>\n---\nReturn JSON findings only.';
const MSG2 = 'Review this HTML for design system compliance. Return JSON.\n--- test2.html ---\n<div style="padding:10px"><h1 style="font-size:30px">Title</h1></div>\n---\nReturn JSON findings only.';

async function poll(token, convId, watermark) {
  for (let i = 0; i < 15; i++) {
    await new Promise(r => setTimeout(r, 2000));
    const params = watermark ? `?watermark=${watermark}` : '';
    const res = await axios.get(`${DL}/conversations/${convId}/activities${params}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const wm = res.data.watermark;
    const replies = (res.data.activities || []).filter(
      a => a.type === 'message' && a.from?.id !== 'design-review-agent'
    );
    if (replies.length > 0) {
      return { text: replies.map(r => r.text).join('\n'), watermark: wm };
    }
    watermark = wm;
  }
  return { text: '(timeout)', watermark };
}

(async () => {
  const tkRes = await axios.post(`${DL}/tokens/generate`, {}, {
    headers: { Authorization: `Bearer ${SECRET}` },
  });
  const token = tkRes.data.token;

  const convRes = await axios.post(`${DL}/conversations`, {}, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const convId = convRes.data.conversationId;
  const convToken = convRes.data.token || token;

  // Message 1
  console.log('=== SENDING MESSAGE 1 ===');
  await axios.post(`${DL}/conversations/${convId}/activities`, {
    type: 'message', from: { id: 'design-review-agent' }, text: MSG1,
  }, { headers: { Authorization: `Bearer ${convToken}` } });

  const r1 = await poll(convToken, convId, undefined);
  console.log('REPLY 1:', r1.text.slice(0, 500));

  // Message 2 (same conversation)
  console.log('\n=== SENDING MESSAGE 2 ===');
  await axios.post(`${DL}/conversations/${convId}/activities`, {
    type: 'message', from: { id: 'design-review-agent' }, text: MSG2,
  }, { headers: { Authorization: `Bearer ${convToken}` } });

  const r2 = await poll(convToken, convId, r1.watermark);
  console.log('REPLY 2:', r2.text.slice(0, 500));
})().catch(e => console.error(e.response?.data || e.message));
