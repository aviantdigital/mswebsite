import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// Replace this with your actual Zapier webhook URL in production
// Ideally, this should be stored in an environment variable
const ZAPIER_WEBHOOK_URL = process.env.ZAPIER_WEBHOOK_URL || "https://hooks.zapier.com/hooks/catch/your-webhook-id-here";

// Define the type for attachments
type Attachment = {
  path: string;
  url: string;
  name: string;
  size: number;
  type: string;
};

export async function POST(request: Request) {
  try {
    // Parse the request body
    const body = await request.json();
    
    // Validate required fields
    if (!body.firstName || !body.email || !body.message) {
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
    
    // Process attachments if any
    const validatedAttachments: Attachment[] = [];
    
    if (Array.isArray(body.attachments) && body.attachments.length > 0) {
      // Verify each attachment exists in Supabase storage
      for (const attachment of body.attachments) {
        if (!attachment.path || !attachment.url) {
          continue; // Skip invalid attachments
        }
        
        try {
          // Check if the file exists in storage
          const { data } = supabase.storage
            .from('miamistairs')
            .getPublicUrl(attachment.path);
            
          if (!data || !data.publicUrl) {
            console.error('Error verifying attachment: No public URL found');
            continue; // Skip this attachment
          }
          
          // Add to validated attachments
          validatedAttachments.push({
            name: attachment.name,
            url: data.publicUrl, // Use the verified URL
            path: attachment.path,
            size: attachment.size,
            type: attachment.type
          });
        } catch (error) {
          console.error('Error processing attachment:', error);
          // Continue with other attachments
        }
      }
    }
    
    // Prepare data for Zapier
    const zapierData = {
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email,
      phone: body.phone || 'Not provided',
      projectStage: body.projectStage || 'Not specified',
      projectType: body.projectType || 'Not specified',
      projectCity: body.projectCity || 'Not specified',
      message: body.message,
      submittedAt: new Date().toISOString(),
      attachments: validatedAttachments.map(attachment => ({
        name: attachment.name,
        url: attachment.url,
        type: attachment.type,
        size: attachment.size
      }))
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
    console.error('Contact form submission error:', error);
    return NextResponse.json(
      { error: 'Failed to process your request' },
      { status: 500 }
    );
  }
} 