import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import crypto from 'crypto';

function formatInTimeZone(date: Date, timeZone: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone,
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      timeZoneName: 'short',
    }).format(date);
  } catch {
    return date.toUTCString();
  }
}

function toIcsUtc(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function buildIcsInvite(params: {
  uid: string;
  start: Date;
  end: Date;
  summary: string;
  description: string;
  location: string;
  organizerEmail: string;
}): string {
  const safeDesc = params.description.replace(/\r?\n/g, '\\n');
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Zyrodev//Meeting Scheduler//EN',
    'METHOD:REQUEST',
    'BEGIN:VEVENT',
    `UID:${params.uid}`,
    `DTSTAMP:${toIcsUtc(new Date())}`,
    `DTSTART:${toIcsUtc(params.start)}`,
    `DTEND:${toIcsUtc(params.end)}`,
    `SUMMARY:${params.summary}`,
    `DESCRIPTION:${safeDesc}`,
    `LOCATION:${params.location}`,
    `ORGANIZER;CN=Zyrodev:mailto:${params.organizerEmail}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export async function POST(request: Request) {
  try {
    const {
      name,
      email,
      company,
      preferredDateTime,
      clientDateTimeISO,
      clientTimeZone,
      agenda,
    } = await request.json();

    const startDate = clientDateTimeISO ? new Date(clientDateTimeISO) : new Date();
    const endDate = new Date(startDate.getTime() + 30 * 60 * 1000);

    const shortCode = String(crypto.randomInt(1000, 9999));
    const meetLink = `https://meet.jit.si/Zyrodev-Call-${shortCode}`;

    const clientFormatted = clientDateTimeISO
      ? formatInTimeZone(startDate, clientTimeZone || 'UTC')
      : preferredDateTime;
    const istFormatted = clientDateTimeISO
      ? formatInTimeZone(startDate, 'Asia/Kolkata')
      : 'Check client local time';

    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_SERVER_USER,
        pass: process.env.EMAIL_SERVER_PASSWORD,
      },
    });

    const founderRecipients = (process.env.EMAIL_TO || process.env.EMAIL_SERVER_USER || '')
      .split(',')
      .map((addr) => addr.trim())
      .filter(Boolean);

    const icsContent = buildIcsInvite({
      uid: `call-${shortCode}-${Date.now()}@zyrodev.com`,
      start: startDate,
      end: endDate,
      summary: `Zyrodev Consultation — ${name}${company ? ` (${company})` : ''}`,
      description: `Meeting Link: ${meetLink}\nClient Time: ${clientFormatted}\nIST Time: ${istFormatted}\nAgenda: ${agenda}`,
      location: meetLink,
      organizerEmail: process.env.EMAIL_SERVER_USER || 'ankit@zyrodev.com',
    });

    const icsAttachment = {
      filename: 'zyrodev-meeting.ics',
      content: icsContent,
      contentType: 'text/calendar; charset=utf-8; method=REQUEST',
    };

    // 1. Send to both founders
    await transporter.sendMail({
      from: `"Zyrodev Scheduler" <${process.env.EMAIL_SERVER_USER}>`,
      to: founderRecipients,
      replyTo: email,
      subject: `New Call Booked: ${name} (${istFormatted})`,
      html: `
        <h2>New Meeting Scheduled</h2>
        <p><strong>Client:</strong> ${name} (${email})</p>
        <p><strong>Company:</strong> ${company || 'Not provided'}</p>
        <p><strong>Client Local Time (${clientTimeZone || 'N/A'}):</strong> ${clientFormatted}</p>
        <p><strong>Zyrodev Team Time (IST):</strong> ${istFormatted}</p>
        <p><strong>Meeting Link:</strong> <a href="${meetLink}">${meetLink}</a></p>
        <hr />
        <h3>Agenda:</h3>
        <p>${agenda}</p>
      `,
      attachments: [icsAttachment],
    });

    // 2. Send confirmation + calendar invite to client
    if (email) {
      await transporter.sendMail({
        from: `"Zyrodev Team" <${process.env.EMAIL_SERVER_USER}>`,
        to: email,
        subject: `Confirmed: Your Call with Zyrodev (${clientFormatted})`,
        html: `
          <h2>Your Call with Zyrodev is Confirmed</h2>
          <p>Hi ${name},</p>
          <p>Thanks for booking a consultation with us. Here are your call details:</p>
          <ul>
            <li><strong>Your Local Time:</strong> ${clientFormatted}</li>
            <li><strong>Our Team Time (IST):</strong> ${istFormatted}</li>
            <li><strong>Meeting Link:</strong> <a href="${meetLink}">${meetLink}</a></li>
          </ul>
          <p>We've attached a <code>.ics</code> calendar invite so you can add it directly to your calendar.</p>
          <p>Best,<br/>Ankit &amp; Devanshu — Zyrodev</p>
        `,
        attachments: [icsAttachment],
      });
    }

    return NextResponse.json(
      {
        message: 'Meeting scheduled successfully!',
        meetLink,
        clientFormatted,
        istFormatted,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Book Meeting Error:', error);
    return NextResponse.json(
      {
        message: 'Failed to send email. Please check your email configuration.',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
