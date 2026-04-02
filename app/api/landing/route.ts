import { NextResponse } from 'next/server';

// Replace this with your actual Zapier webhook URL in production
// Ideally, this should be stored in an environment variable
const ZAPIER_WEBHOOK_URL = process.env.ZAPIER_WEBHOOK_URL || "https://hooks.zapier.com/hooks/catch/your-webhook-id-here";

export async function POST(request: Request) {
  try {
    // Parse the request body
    const body = await request.json();
    
    // Validate required fields
    if (!body.name || !body.email) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }
    
    // Basic phone validation (if provided)
    if (body.phone) {
      const phoneRegex = /^[\d\s\-\(\)\.+]+$/;
      if (!phoneRegex.test(body.phone)) {
        return NextResponse.json(
          { error: 'Invalid phone number' },
          { status: 400 }
        );
      }
    }
    
    // Prepare data for Zapier
    const zapierData = {
      // Basic contact info
      name: body.name,
      email: body.email,
      phone: body.phone || 'Not provided',
      
      // Project details
      projectStage: body.projectStage || 'Not specified',
      projectType: body.projectType || 'Not specified',
      projectCity: body.projectCity || 'Not specified',
      
      // Message
      message: body.message || 'No additional details provided',
      
      // Metadata
      source: 'Landing Page',
      submittedAt: new Date().toISOString(),
      
      // Lead qualification
      leadType: 'Quote Request',
      priority: 'High'
    };
    
    // Send data to Zapier webhook
    const zapierResponse = await fetch(ZAPIER_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(zapierData),
    });
    
    if (!zapierResponse.ok) {
      throw new Error(`Zapier webhook error: ${zapierResponse.statusText}`);
    }
    
    // Return success response
    return NextResponse.json({ success: true });
    
  } catch (error) {
    console.error('Landing page form submission error:', error);
    return NextResponse.json(
      { error: 'Failed to process your request' },
      { status: 500 }
    );
  }
}
