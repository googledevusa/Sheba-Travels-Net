import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const escapeHtml = (value) =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

const isValidEmail = (email) =>
  typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

export async function POST(req) {
  try {
    const data = await req.json();
    const { name, phone, email, address, packageDetails, grandTotal } = data;

    const smtpHost = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
    const smtpPort = Number(process.env.SMTP_PORT || 587);
    const smtpSecure = process.env.SMTP_SECURE
      ? process.env.SMTP_SECURE === 'true'
      : smtpPort === 465;
    const smtpUser = (process.env.SMTP_USER || '').trim();
    const smtpPassword = (process.env.SMTP_PASSWORD || '').replace(/\s+/g, '');
    const recipient = (process.env.SMTP_RECIPIENT || smtpUser).trim();

    if (!smtpUser || !smtpPassword || !recipient) {
      return NextResponse.json(
        {
          success: false,
          error:
            'Email service is not configured. Please set SMTP_USER and SMTP_PASSWORD in .env.local and restart the server.',
        },
        { status: 500 }
      );
    }

    if (!name || !phone || !Number.isFinite(Number(grandTotal))) {
      return NextResponse.json(
        { success: false, error: 'Please provide valid name, phone number, and package details.' },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPassword,
      },
      connectionTimeout: 15000,
      greetingTimeout: 15000,
      socketTimeout: 20000,
    });

    await transporter.verify();

    const safeName = escapeHtml(name);
    const safePhone = escapeHtml(phone);
    const safeEmail = escapeHtml(email || 'Not provided');
    const safeAddress = escapeHtml(address || 'Not provided');
    const safeTotal = Number(grandTotal).toLocaleString('en-IN');

    const labelMap = {
      plan: 'Umrah Plan',
      adults: 'Adults',
      flight: 'Air Ticket',
      visa: 'Visa Option',
      hotel: 'Hotel Category',
      catering: 'Catering',
      makkahZiyarah: 'Makkah Ziyarah',
      madinahZiyarah: 'Madinah Ziyarah',
      transfer: 'Airport Transfer',
      fullTimeCar: 'Full-Time Car',
    };

    const safePackageDetails = Object.entries(packageDetails || {})
      .map(([key, value]) => {
        const label = escapeHtml(labelMap[key] || key);
        return `<li><strong>${label}:</strong> ${escapeHtml(value)}</li>`;
      })
      .join('');

    // 1. Send Admin Notification Email
    await transporter.sendMail({
      from: `"Sheba Travels" <${smtpUser}>`,
      replyTo: isValidEmail(email) ? email.trim() : undefined,
      to: recipient,
      subject: `New Umrah Booking Request from ${String(name).trim()}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
          <h2 style="color: #0d2b88;">New Custom Umrah Booking Request</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Phone / WhatsApp:</strong> ${safePhone}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Address:</strong> ${safeAddress}</p>
          <p><strong>Estimated Grand Total:</strong> ৳${safeTotal}</p>
          <h3 style="margin-top: 16px;">Selected Package Details</h3>
          <ul>${safePackageDetails}</ul>
        </div>
      `,
    });

    // 2. Send Customer Confirmation Email (non-blocking if customer address fails)
    let customerEmailSent = false;
    if (isValidEmail(email)) {
      try {
        await transporter.sendMail({
          from: `"Sheba Travels International" <${smtpUser}>`,
          to: email.trim(),
          subject: 'Your Custom Umrah Package Summary — Sheba Travels',
          html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
              <h2 style="color: #0d2b88;">Thank you, ${safeName}!</h2>
              <p>We have received your custom Umrah package request. Our team will contact you shortly.</p>
              <p><strong>Estimated Grand Total:</strong> ৳${safeTotal}</p>
              <h3 style="margin-top: 16px;">Your Package Summary</h3>
              <ul>${safePackageDetails}</ul>
              <p style="margin-top: 20px; font-size: 0.9rem; color: #475569;">
                Sheba Travels International • Hotline: +880 1711-000000
              </p>
            </div>
          `,
        });
        customerEmailSent = true;
      } catch (customerErr) {
        console.warn('Admin email sent, but customer confirmation email failed:', customerErr);
      }
    }

    return NextResponse.json({ success: true, customerEmailSent });
  } catch (error) {
    console.error('Unable to send Umrah quote email:', error);

    let userMessage = 'Unable to send booking email.';
    if (error?.code === 'EAUTH') {
      userMessage =
        'SMTP authentication failed. Check SMTP_USER and use a valid 16-character Gmail App Password in SMTP_PASSWORD.';
    } else if (error?.code === 'ESOCKET' || error?.code === 'ETIMEDOUT' || error?.code === 'ECONNECTION') {
      userMessage =
        'Could not connect to the SMTP mail server. Check SMTP_HOST/SMTP_PORT or outbound firewall settings.';
    } else if (error?.message) {
      userMessage = error.message;
    }

    return NextResponse.json({ success: false, error: userMessage }, { status: 500 });
  }
}
