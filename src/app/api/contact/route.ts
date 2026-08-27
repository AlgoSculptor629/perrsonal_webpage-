import { NextResponse } from 'next/server';
import { saveContactMessage } from '@/lib/data-service';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are all required.' },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const result = await saveContactMessage({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    });

    if (!result.success) {
      return NextResponse.json(
        { error: result.error || 'Database submission failed.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, message: 'Message sent successfully.' });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error while processing message.' },
      { status: 500 }
    );
  }
}
