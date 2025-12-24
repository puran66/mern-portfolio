import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const contactSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Invalid email address'),
    service: z.string().min(1, 'Please select a service'),
    message: z.string().min(10, 'Message must be at least 10 characters'),
});

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        // Validate the request body
        const validatedData = contactSchema.parse(body);

        // Log the contact form submission (in production, you would send an email or save to database)
        console.log('Contact Form Submission:', {
            name: validatedData.name,
            email: validatedData.email,
            service: validatedData.service,
            message: validatedData.message,
            timestamp: new Date().toISOString(),
        });

        // TODO: In production, integrate with email service (SendGrid, Resend, etc.)
        // Example:
        // await sendEmail({
        //   to: 'your-email@example.com',
        //   from: validatedData.email,
        //   subject: `New Contact Form: ${validatedData.service}`,
        //   text: validatedData.message,
        // });

        return NextResponse.json(
            {
                success: true,
                message: 'Message received successfully!'
            },
            { status: 200 }
        );

    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json(
                {
                    success: false,
                    message: 'Validation error',
                    errors: error.errors
                },
                { status: 400 }
            );
        }

        console.error('Contact form error:', error);
        return NextResponse.json(
            {
                success: false,
                message: 'Internal server error'
            },
            { status: 500 }
        );
    }
}
