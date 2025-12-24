import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        // Your deployed Google Apps Script Web App URL
        const GOOGLE_SCRIPT_URL = process.env.GOOGLE_SHEET_WEBHOOK_URL ||
            'https://script.google.com/macros/s/AKfycbyCjcTsj-hVVKIMaxr7hTcbZAzRT3mIuEBjmLmZksTAbDQGuBsgJWMGUNnV2zqMDI8/exec';

        // Validate required fields based on mode
        if (body.mode === 'hire') {
            if (!body.serviceOrCompany || !body.email || !body.techRequirements || !body.description) {
                return NextResponse.json(
                    { error: 'Missing required fields for hire mode' },
                    { status: 400 }
                );
            }
        } else if (body.mode === 'micro-jobs') {
            if (!body.name || !body.email || !body.serviceType || !body.description) {
                return NextResponse.json(
                    { error: 'Missing required fields for micro-jobs mode' },
                    { status: 400 }
                );
            }
        }

        // Send data to Google Sheets via Apps Script
        const response = await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                ...body,
                timestamp: new Date().toISOString(),
                source: 'Portfolio Website'
            }),
            redirect: 'follow'
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('Google Sheets API Error:', errorText);
            return NextResponse.json(
                {
                    success: false,
                    error: 'Failed to send data to Google Sheets',
                    details: errorText
                },
                { status: 500 }
            );
        }

        const result = await response.json();

        return NextResponse.json({
            success: true,
            message: 'Brief submitted successfully',
            data: result
        }, { status: 200 });

    } catch (error) {
        console.error('Error processing brief submission:', error);
        return NextResponse.json(
            {
                success: false,
                error: 'Internal server error',
                message: error instanceof Error ? error.message : 'Unknown error'
            },
            { status: 500 }
        );
    }
}
