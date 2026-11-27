import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req) {
  try {
    const body = await req.json();
    const { contact, flightData } = body || {};

    if (!contact?.name || !contact?.phone || !contact?.email || !flightData?.from || !flightData?.to) {
      return NextResponse.json(
        { success: false, error: 'Missing required contact or flight fields.' },
        { status: 400 }
      );
    }

    const smtpHost = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
    const smtpPort = Number(process.env.SMTP_PORT || 587);
    const smtpUser = (process.env.SMTP_USER || '').trim();
    const smtpPass = (process.env.SMTP_PASSWORD || process.env.SMTP_PASS || '').replace(/\s+/g, '');
    const adminEmail =
      process.env.SMTP_RECIPIENT || process.env.ADMIN_EMAIL || smtpUser || 'info@shebatravelsbd.com';

    if (!smtpUser || !smtpPass) {
      return NextResponse.json(
        {
          success: false,
          error: 'Email service is not configured. Set SMTP_USER and SMTP_PASSWORD in .env.local and restart the server.',
        },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const adminHtml = `
      <h2>New Flight Ticketing Inquiry — Sheba Travels International</h2>
      <h3>User Contact Details</h3>
      <ul>
        <li><strong>Name:</strong> ${contact.name}</li>
        <li><strong>Phone / WhatsApp:</strong> ${contact.phone}</li>
        <li><strong>Email:</strong> ${contact.email}</li>
        <li><strong>Notes:</strong> ${contact.notes || 'N/A'}</li>
      </ul>
      <h3>Flight Travel Data</h3>
      <ul>
        <li><strong>Trip Type:</strong> ${flightData.tripType} (${flightData.tripTypeBn || ''})</li>
        <li><strong>Route:</strong> ${flightData.from} → ${flightData.to}</li>
        <li><strong>Departure Date:</strong> ${flightData.departDate}</li>
        <li><strong>Return Date:</strong> ${flightData.returnDate}</li>
        <li><strong>Multi-City Leg:</strong> ${flightData.secondLeg}</li>
        <li><strong>Travelers:</strong> ${flightData.travelers}</li>
        <li><strong>Cabin Class:</strong> ${flightData.cabinClass}</li>
      </ul>
    `;

    const userThankYouHtml = `
      <h2>Thank You for Contacting Sheba Travels International</h2>
      <p>Dear ${contact.name},</p>
      <p>Thank you for sharing your flight travel requirements with us. Our ticketing team has received your request and will reach out to you shortly.</p>
      <h3>Your Flight Summary</h3>
      <ul>
        <li><strong>Trip Type:</strong> ${flightData.tripType}</li>
        <li><strong>Route:</strong> ${flightData.from} → ${flightData.to}</li>
        <li><strong>Departure Date:</strong> ${flightData.departDate}</li>
        <li><strong>Return Date:</strong> ${flightData.returnDate}</li>
        ${
          flightData.secondLeg && flightData.secondLeg !== 'N/A'
            ? `<li><strong>Additional Leg:</strong> ${flightData.secondLeg}</li>`
            : ''
        }
        <li><strong>Travelers:</strong> ${flightData.travelers}</li>
        <li><strong>Cabin Class:</strong> ${flightData.cabinClass}</li>
      </ul>
      <p>Best regards,<br/><strong>Sheba Travels International</strong></p>
    `;

    await transporter.sendMail({
      from: `"Sheba Travels Flight Desk" <${smtpUser}>`,
      to: adminEmail,
      replyTo: contact.email,
      subject: `New Flight Request: ${flightData.from} → ${flightData.to} (${contact.name})`,
      html: adminHtml,
    });

    await transporter.sendMail({
      from: `"Sheba Travels International" <${smtpUser}>`,
      to: contact.email,
      subject: 'Thank You — Your Flight Inquiry Summary (Sheba Travels)',
      html: userThankYouHtml,
    });

    return NextResponse.json({ success: true, message: 'Admin and thank-you emails sent.' });
  } catch (err) {
    console.error('Flight quote email error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}