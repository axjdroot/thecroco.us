import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
    try {
        const { name, email, subject, message } = await req.json();

        // Validate required fields
        if (!name || !email || !message) {
            return NextResponse.json(
                { error: "Name, email, and message are required." },
                { status: 400 }
            );
        }

        // Create transporter with Gmail SMTP
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.GMAIL_USER,
                pass: process.env.GMAIL_PASS,
            },
        });

        // Send email
        await transporter.sendMail({
            from: `"${name}" <${process.env.GMAIL_USER}>`,
            to: process.env.GMAIL_TO,
            replyTo: email,
            subject: subject
                ? `[The Croco] ${subject}`
                : `[The Croco] New enquiry from ${name}`,
            html: `
                <div style="font-family: 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 32px; border: 1px solid #eef0f6; border-radius: 12px;">
                    <h2 style="margin: 0 0 24px; font-size: 20px; color: #1e1e1e;">New Contact Form Submission</h2>
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr>
                            <td style="padding: 12px 0; border-bottom: 1px solid #eef0f6; color: #5a6271; font-size: 14px; width: 100px;">Name</td>
                            <td style="padding: 12px 0; border-bottom: 1px solid #eef0f6; color: #1e1e1e; font-weight: 500;">${name}</td>
                        </tr>
                        <tr>
                            <td style="padding: 12px 0; border-bottom: 1px solid #eef0f6; color: #5a6271; font-size: 14px;">Email</td>
                            <td style="padding: 12px 0; border-bottom: 1px solid #eef0f6; color: #1e1e1e; font-weight: 500;">
                                <a href="mailto:${email}" style="color: #1e1e1e;">${email}</a>
                            </td>
                        </tr>
                        ${subject ? `
                        <tr>
                            <td style="padding: 12px 0; border-bottom: 1px solid #eef0f6; color: #5a6271; font-size: 14px;">Subject</td>
                            <td style="padding: 12px 0; border-bottom: 1px solid #eef0f6; color: #1e1e1e; font-weight: 500;">${subject}</td>
                        </tr>
                        ` : ""}
                    </table>
                    <div style="margin-top: 24px; padding: 20px; background: #f8f9fb; border-radius: 8px;">
                        <p style="margin: 0 0 8px; color: #5a6271; font-size: 14px;">Message</p>
                        <p style="margin: 0; color: #1e1e1e; line-height: 1.6; white-space: pre-wrap;">${message}</p>
                    </div>
                    <p style="margin: 24px 0 0; color: #8a919b; font-size: 12px;">Sent via The Croco contact form</p>
                </div>
            `,
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Contact form error:", error);
        return NextResponse.json(
            { error: "Failed to send message. Please try again." },
            { status: 500 }
        );
    }
}
