
// Map of Product Categories to Discord Role/User IDs
// DEMO MODE: These are placeholder IDs. 
// Replace with real Role IDs (e.g., <@&123456789>) or User IDs (e.g., <@123456789>)
const PRODUCT_CONTACTS = {
  'frontend': '<@&999999999999> (Frontend Team)', 
  'backend': '<@&888888888888> (Backend Team)', 
  'billing': '<@&777777777777> (Finance Team)',
  'feature': '<@&666666666666> (Product Team)'
};

export async function sendDiscordNotification(ticketData) {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  
  if (!webhookUrl) {
    console.log('⚠️ Discord Webhook URL not set. Skipping notification.');
    console.log('📝 Payload:', ticketData);
    return false;
  }

  // Get the mention string based on the product tag
  const mention = PRODUCT_CONTACTS[ticketData.product] || '';
  
  // Construct the message content (text outside the embed for mentions)
  const content = mention ? `🔔 Attention ${mention}: New Ticket Incoming!` : '🔔 New Ticket Submitted';

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content: content,
        embeds: [{
          title: `🎫 ${ticketData.title}`,
          description: ticketData.description.substring(0, 1000),
          color: 0x5865F2, // Discord Blurple
          fields: [
            { name: 'Product/Category', value: ticketData.product?.toUpperCase() || 'GENERAL', inline: true },
            { name: 'Submitted By', value: ticketData.contact || 'Anonymous', inline: true },
            { name: 'Ticket ID', value: ticketData.id || 'Pending', inline: false }
          ],
          timestamp: new Date().toISOString(),
          footer: {
            text: 'Supabase Ticket Bot'
          }
        }]
      })
    });

    if (!response.ok) {
      console.error('❌ Discord Webhook failed:', await response.text());
      return false;
    }
    return true;
  } catch (error) {
    console.error('❌ Discord Webhook error:', error);
    return false;
  }
}
