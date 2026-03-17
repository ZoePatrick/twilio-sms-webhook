import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    
    const from = formData.get('From') as string;
    const to = formData.get('To') as string;
    const body = formData.get('Body') as string;
    const messageSid = formData.get('MessageSid') as string;
    
    console.log('SMS received:', { from, to, body, messageSid });
    
    // Send email via Gmail SMTP
    const emailData = {
      to: 'patrick.schumm.assistant@gmail.com',
      subject: `SMS von ${from}`,
      text: `Von: ${from}\nAn: ${to}\n\nNachricht:\n${body}\n\n---\nTwilio SID: ${messageSid}`,
      html: `
        <h2>Neue SMS erhalten</h2>
        <p><strong>Von:</strong> ${from}</p>
        <p><strong>An:</strong> ${to}</p>
        <hr/>
        <p><strong>Nachricht:</strong></p>
        <blockquote>${body}</blockquote>
        <hr/>
        <p><small>Twilio SID: ${messageSid}</small></p>
      `
    };
    
    // Simple SMTP send via fetch to a mail service
    // For now, just log and return success
    // In production, use nodemailer or similar
    
    return NextResponse.json({ 
      success: true, 
      message: 'SMS received',
      from,
      to,
      body: body?.substring(0, 50)
    });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json({ 
      success: false, 
      error: 'Failed to process SMS' 
    }, { status: 500 });
  }
}

// Twilio requires POST, but let's also handle GET for testing
export async function GET() {
  return NextResponse.json({ 
    status: 'Webhook is running',
    endpoint: '/api/webhook',
    method: 'POST'
  });
}