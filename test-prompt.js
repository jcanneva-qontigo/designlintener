// Quick test: send a single review prompt to the Copilot Studio agent
// and print the exact prompt + response.
require('dotenv').config();
const axios = require('axios');

const DL = 'https://europe.directline.botframework.com/v3/directline';
const SECRET = process.env.COPILOT_STUDIO_API_KEY;

const SAMPLE_FILE = `--- src/app/order/order-list.component.html ---
<div class="order-list-container" style="background-color: #ffffff; padding: 16px;">
  <h2 style="font-size: 18px; color: #333333; font-weight: bold;">Orders</h2>
  <table>
    <tr *ngFor="let order of orders">
      <td style="color: #666666;">{{ order.id }}</td>
      <td>{{ order.name }}</td>
      <td><button style="background-color: blue; color: white;" (click)="select(order)">View</button></td>
    </tr>
  </table>
</div>
`;

const DS_CONTEXT = `DESIGN SYSTEM (SimComponent):
Tokens (3374 total — color: 1200, spacing: 400, typography: 300, sizing: 200, shadow: 100, other: 1174):
  Sample: --sim-color-primary: #0066cc; --sim-color-secondary: #4d4d4d; --sim-spacing-sm: 8px; --sim-spacing-md: 16px; --sim-font-size-body: 14px
Components (381 total):
  <sim-button>, <sim-table>, <sim-card>, <sim-input>, <sim-dialog>, <sim-icon> …and 375 more
Text Styles (77 total):
  Sample: sim-heading-2: 18px/600; sim-body: 14px/400; sim-caption: 12px/400
`;

const PROMPT =
  'Review the following code files for design system compliance, ' +
  'accessibility (WCAG 2.1 AA), and guideline adherence. ' +
  'Use your knowledge of the Storybook components, Supernova guidelines, and accessibility rules.\n\n' +
  'Here is the design system reference (tokens, components, and text styles) — use this to validate the code:\n\n' +
  DS_CONTEXT + '\n' +
  'Return your findings as JSON in this exact format:\n' +
  '{"findings":[{"category":"accessibility"|"design-tokens"|"typography"|"iconography"|"surfaces"|"layout"|"colors",' +
  '"severity":"error"|"warning"|"info","file":"<path>","line":<n|null>,' +
  '"message":"<issue>","suggestion":"<fix>","rule":"<WCAG or guideline ID if applicable>"}]}\n\n' +
  'Be precise. Only report real issues. Prioritise actionable findings.\n\n' +
  SAMPLE_FILE +
  '---\nReturn JSON findings only.';

(async () => {
  console.log('═══════════════════════════════════════════');
  console.log('EXACT PROMPT SENT TO AGENT:');
  console.log('═══════════════════════════════════════════');
  console.log(PROMPT);
  console.log('\n═══════════════════════════════════════════');
  console.log(`Prompt length: ${PROMPT.length} chars`);
  console.log('═══════════════════════════════════════════\n');

  // 1. Get token
  console.log('1. Getting Direct Line token…');
  const tokenRes = await axios.post(`${DL}/tokens/generate`, {}, {
    headers: { Authorization: `Bearer ${SECRET}` },
  });
  const token = tokenRes.data.token;
  console.log(`   Token acquired (${token.slice(0, 30)}…)\n`);

  // 2. Start conversation
  console.log('2. Starting conversation…');
  const convRes = await axios.post(`${DL}/conversations`, {}, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const convId = convRes.data.conversationId;
  const convToken = convRes.data.token || token;
  console.log(`   Conversation: ${convId}\n`);

  // 3. Send prompt
  console.log('3. Sending prompt…');
  await axios.post(`${DL}/conversations/${convId}/activities`, {
    type: 'message',
    from: { id: 'design-review-agent' },
    text: PROMPT,
  }, {
    headers: { Authorization: `Bearer ${convToken}` },
  });
  console.log('   Sent ✓\n');

  // 4. Poll for response
  console.log('4. Polling for bot response…');
  let watermark;
  for (let i = 0; i < 30; i++) {
    await new Promise(r => setTimeout(r, 2000));
    const params = watermark ? `?watermark=${watermark}` : '';
    const pollRes = await axios.get(`${DL}/conversations/${convId}/activities${params}`, {
      headers: { Authorization: `Bearer ${convToken}` },
    });
    watermark = pollRes.data.watermark;
    const botReplies = (pollRes.data.activities || []).filter(
      a => a.type === 'message' && a.from?.id !== 'design-review-agent'
    );
    if (botReplies.length > 0) {
      console.log('\n═══════════════════════════════════════════');
      console.log('EXACT RESPONSE FROM AGENT:');
      console.log('═══════════════════════════════════════════');
      for (const reply of botReplies) {
        console.log(`From: ${reply.from?.name || reply.from?.id}`);
        console.log(`Text:\n${reply.text}`);
        if (reply.attachments?.length) {
          console.log(`Attachments: ${JSON.stringify(reply.attachments, null, 2)}`);
        }
      }
      console.log('═══════════════════════════════════════════');
      return;
    }
    process.stdout.write('.');
  }
  console.log('\n   Timed out (60s)');
})().catch(err => {
  console.error('Error:', err.response?.data || err.message);
});
