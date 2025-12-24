import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const deploymentBriefSchema = z.object({
    projectCodename: z.string().min(2, 'Project name must be at least 2 characters'),
    techRequirements: z.array(z.string()).min(1, 'Please select at least one technology'),
    budgetAllocation: z.string().min(1, 'Please select a budget range'),
    timestamp: z.string().optional(),
});

type DeploymentBriefData = z.infer<typeof deploymentBriefSchema>;

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        // Validate the request body
        const validatedData = deploymentBriefSchema.parse(body);

        // Log the deployment brief (in production, you would send an email or save to database)
        console.log('='.repeat(60));
        console.log('📋 NEW DEPLOYMENT BRIEF RECEIVED');
        console.log('='.repeat(60));
        console.log('Project Codename:', validatedData.projectCodename);
        console.log('Tech Requirements:', validatedData.techRequirements.join(', '));
        console.log('Budget Allocation:', validatedData.budgetAllocation);
        console.log('Timestamp:', validatedData.timestamp || new Date().toISOString());
        console.log('='.repeat(60));

        // TODO: Production Integration Options

        // Option 1: Send Email Notification
        // Uncomment and configure when ready to use email service
        /*
        if (process.env.RESEND_API_KEY) {
          const { Resend } = require('resend');
          const resend = new Resend(process.env.RESEND_API_KEY);
    
          await resend.emails.send({
            from: 'portfolio@yourdomain.com',
            to: 'your-email@example.com',
            subject: `🚀 New Deployment Brief: ${validatedData.projectCodename}`,
            html: `
              <div style="font-family: monospace; background: #0a0a0a; color: #10b981; padding: 20px;">
                <h2 style="color: #10b981;">NEW DEPLOYMENT BRIEF</h2>
                <div style="background: #1a1a1a; padding: 15px; border-left: 3px solid #10b981; margin: 20px 0;">
                  <p><strong>Project Codename:</strong> ${validatedData.projectCodename}</p>
                  <p><strong>Tech Stack:</strong> ${validatedData.techRequirements.join(', ')}</p>
                  <p><strong>Budget:</strong> ${validatedData.budgetAllocation}</p>
                  <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
                </div>
              </div>
            `,
          });
        }
        */

        // Option 2: Save to Database
        // Uncomment and configure when ready to use database
        /*
        if (process.env.DATABASE_URL) {
          // Example with Prisma
          const { PrismaClient } = require('@prisma/client');
          const prisma = new PrismaClient();
    
          await prisma.deploymentBrief.create({
            data: {
              projectCodename: validatedData.projectCodename,
              techRequirements: validatedData.techRequirements,
              budgetAllocation: validatedData.budgetAllocation,
              createdAt: new Date(),
            },
          });
    
          await prisma.$disconnect();
        }
        */

        // Option 3: Send to External Service (Slack, Discord, etc.)
        /*
        if (process.env.SLACK_WEBHOOK_URL) {
          await fetch(process.env.SLACK_WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              text: `🚀 New Deployment Brief: ${validatedData.projectCodename}`,
              blocks: [
                {
                  type: 'section',
                  text: {
                    type: 'mrkdwn',
                    text: `*Project:* ${validatedData.projectCodename}\n*Tech:* ${validatedData.techRequirements.join(', ')}\n*Budget:* ${validatedData.budgetAllocation}`
                  }
                }
              ]
            }),
          });
        }
        */

        return NextResponse.json(
            {
                success: true,
                message: 'Deployment brief received successfully!',
                data: {
                    projectCodename: validatedData.projectCodename,
                    techCount: validatedData.techRequirements.length,
                    budget: validatedData.budgetAllocation,
                }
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

        console.error('Deployment brief error:', error);
        return NextResponse.json(
            {
                success: false,
                message: 'Internal server error'
            },
            { status: 500 }
        );
    }
}
