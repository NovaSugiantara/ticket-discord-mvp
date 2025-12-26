
export async function sendDiscordNotification(ticketData) {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  
  if (!webhookUrl) {
    console.log('⚠️ Discord Webhook URL not set. Skipping notification.');
    console.log('📝 Payload that would have been sent:', ticketData);
    return false;
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        embeds: [{
          title: '🎫 New Ticket Submitted',
          color: 0x3b82f6, // Blue
          fields: [
            { name: 'Title', value: ticketData.title },
            { name: 'Description', value: ticketData.description.substring(0, 1000) }, // Limit length
            { name: 'Contact', value: ticketData.contact || 'N/A' },
            { name: 'Ticket ID', value: ticketData.id || 'Pending' }
          ],
          timestamp: new Date().toISOString()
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
