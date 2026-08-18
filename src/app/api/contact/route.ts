import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    // Check if email is configured
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      return NextResponse.json({
        message: 'Email service not configured. Please contact us directly at douglasguimaraes888@gmail.com'
      }, { status: 503 });
    }

    // 1. Configure Transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // 2. Email to Admin (Notifications)
    const adminMailOptions = {
      from: process.env.EMAIL_USER,
      to: ['douglasguimaraes888@gmail.com', 'jasontravisb@gmail.com'],
      subject: `New Request from ${name} - Joe's Artisan Sourdough`,
      text: `
          Name: ${name}
          Email: ${email}
          
          Message:
          ${message}
        `,
      html: `
          <h3>New Request from ${name}</h3>
          <p><strong>Email:</strong> ${email}</p>
          <hr />
          <p style="white-space: pre-wrap;">${message}</p>
        `
    };

    // 3. Auto-Reply to User
    const userMailOptions = {
      from: `"Joe's Artisan Sourdough" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "We received your request - Joe's Artisan Sourdough",
      text: `
          Hola ${name},

          Thank you for reaching out to Puro Pan. 
          
          We have received your message and will review it shortly. 
          As we are often tending to the ovens, please allow us some time to respond.

          Sincerely,
          Douglas Guimaraes
          Joe Puro Sourdough
        `,
      html: `
          <div style="font-family: serif; color: #3E2723; max-width: 600px;">
            <h2>Hola ${name},</h2>
            <p>Thank you for reaching out to Joe's Artisan Sourdough.</p>
            <p>We have received your message and will review it shortly. As we are often tending to the ovens, please allow us some time to respond.</p>
            <br />
            <p>Sincerely,</p>
            <p><strong>Douglas Guimaraes</strong><br/>Joe Puro Sourdough</p>
          </div>
        `
    };

    // Send both
    await Promise.all([
      transporter.sendMail(adminMailOptions),
      transporter.sendMail(userMailOptions)
    ]);

    return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });

  } catch (error) {
    console.error('Email error:', error);
    return NextResponse.json({
      message: 'Failed to send email. Please try again or contact us directly at douglasguimaraes888@gmail.com'
    }, { status: 500 });
  }
}
