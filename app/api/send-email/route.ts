import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      ownerName,
      turfName,
      phone,
      whatsapp,
      email,
      city,
      location,
      sports,
      courtCount,
      bookingMethod,
      website,
      additionalInfo,
    } = body;

    if (!ownerName || !turfName || !phone || !city) {
      return NextResponse.json(
        { error: "Owner Name, Turf Name, Phone Number, and City are required." },
        { status: 400 }
      );
    }

    const mailUser = process.env.MAIL_USER;
    const mailPass = process.env.MAIL_PASS;

    if (!mailUser || !mailPass) {
      return NextResponse.json(
        { error: "Email credentials not configured on server." },
        { status: 500 }
      );
    }

    // Configure Nodemailer transporter with Gmail
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: mailUser,
        pass: mailPass,
      },
    });

    const sportsList = Array.isArray(sports) && sports.length > 0 ? sports.join(", ") : "Not specified";

    // 1. Email to Admin (turfzy2026@gmail.com)
    const adminMailOptions = {
      from: `"Turfzy Onboarding" <${mailUser}>`,
      to: mailUser,
      replyTo: email || mailUser,
      subject: `⚽ New Turf Partner Lead: ${turfName} (${ownerName})`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: 'Segoe UI', Arial, sans-serif; background-color: #f4f5f0; margin: 0; padding: 20px; color: #111; }
            .card { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.08); border: 1px solid #e2e8f0; }
            .header { background: #111111; padding: 24px; text-align: center; border-bottom: 4px solid #7ED321; }
            .header h1 { color: #ffffff; margin: 0; font-size: 24px; font-weight: 800; }
            .header span { color: #7ED321; }
            .content { padding: 28px; }
            .badge { display: inline-block; background: #7ED321; color: #111; font-weight: bold; font-size: 12px; padding: 4px 12px; rounded-radius: 20px; border-radius: 20px; margin-bottom: 16px; }
            table { width: 100%; border-collapse: collapse; margin-top: 16px; }
            td { padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px; }
            td.label { font-weight: bold; color: #555; width: 35%; background: #f8fafc; }
            td.value { color: #111; font-weight: 600; }
            .footer { background: #f8fafc; padding: 16px; text-align: center; font-size: 12px; color: #718096; border-top: 1px solid #e2e8f0; }
          </style>
        </head>
        <body>
          <div class="card">
            <div class="header">
              <h1>Turf<span>zy</span> Partner Application</h1>
            </div>
            <div class="content">
              <div class="badge">NEW ONBOARDING REQUEST</div>
              <p style="font-size: 15px; color: #4a5568; margin-bottom: 20px;">
                A new turf owner has submitted an onboarding request from the website!
              </p>
              <table>
                <tr><td class="label">Owner Name</td><td class="value">${ownerName}</td></tr>
                <tr><td class="label">Turf Name</td><td class="value">${turfName}</td></tr>
                <tr><td class="label">Phone Number</td><td class="value"><a href="tel:${phone}" style="color:#2563eb;">${phone}</a></td></tr>
                <tr><td class="label">WhatsApp Number</td><td class="value">${whatsapp || phone}</td></tr>
                <tr><td class="label">Email Address</td><td class="value">${email || "N/A"}</td></tr>
                <tr><td class="label">City</td><td class="value">${city}</td></tr>
                <tr><td class="label">Location / Area</td><td class="value">${location || "N/A"}</td></tr>
                <tr><td class="label">Sports Supported</td><td class="value">${sportsList}</td></tr>
                <tr><td class="label">Number of Courts</td><td class="value">${courtCount}</td></tr>
                <tr><td class="label">Current Booking Method</td><td class="value">${bookingMethod}</td></tr>
                <tr><td class="label">Website / Instagram</td><td class="value">${website || "N/A"}</td></tr>
                <tr><td class="label">Additional Notes</td><td class="value">${additionalInfo || "N/A"}</td></tr>
              </table>
            </div>
            <div class="footer">
              Sent automatically via Turfzy Web App • ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}
            </div>
          </div>
        </body>
        </html>
      `,
    };

    // Send Admin Email
    await transporter.sendMail(adminMailOptions);

    // 2. Email Confirmation to Owner/User (if email address was provided)
    if (email && email.trim().includes("@")) {
      const userMailOptions = {
        from: `"Turfzy Team" <${mailUser}>`,
        to: email,
        subject: `🎉 We received your Turfzy Onboarding Request for ${turfName}!`,
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <style>
              body { font-family: 'Segoe UI', Arial, sans-serif; background-color: #f4f5f0; margin: 0; padding: 20px; color: #111; }
              .card { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.08); border: 1px solid #e2e8f0; }
              .header { background: #111111; padding: 28px; text-align: center; border-bottom: 4px solid #7ED321; }
              .header h1 { color: #ffffff; margin: 0; font-size: 26px; font-weight: 800; }
              .header span { color: #7ED321; }
              .content { padding: 32px; }
              h2 { font-size: 20px; color: #111; margin-top: 0; }
              p { font-size: 15px; color: #4a5568; leading-height: 1.6; line-height: 1.6; }
              .btn { display: inline-block; background: #7ED321; color: #111111; font-weight: 800; text-decoration: none; padding: 14px 28px; border-radius: 30px; margin-top: 20px; font-size: 14px; }
              .footer { background: #f8fafc; padding: 20px; text-align: center; font-size: 12px; color: #718096; border-top: 1px solid #e2e8f0; }
            </style>
          </head>
          <body>
            <div class="card">
              <div class="header">
                <h1>Turf<span>zy</span></h1>
              </div>
              <div class="content">
                <h2>Hello ${ownerName}! 👋</h2>
                <p>
                  Thank you for submitting your details for <strong>${turfName}</strong> to become a Turfzy Partner!
                </p>
                <p>
                  Our team has received your application and will review your venue details. We'll be in touch with you shortly at <strong>${phone}</strong> to schedule a live demo of the Turfzy Owner Platform.
                </p>
                <p style="margin-top: 24px; font-weight: 600; color: #2d3748;">
                  What happens next?
                </p>
                <ul style="color: #4a5568; font-size: 14px; line-height: 1.8; padding-left: 20px;">
                  <li>We'll verify your venue location and court details</li>
                  <li>Set up your custom Turfzy Partner dashboard</li>
                  <li>Guide you through automated 24/7 online slot bookings</li>
                </ul>
                <p style="margin-top: 28px; font-size: 14px; color: #718096;">
                  If you have any urgent questions, feel free to reply directly to this email.
                </p>
              </div>
              <div class="footer">
                © ${new Date().getFullYear()} Turfzy • All rights reserved.
              </div>
            </div>
          </body>
          </html>
        `,
      };

      try {
        await transporter.sendMail(userMailOptions);
      } catch (userErr) {
        console.error("Error sending user confirmation email:", userErr);
      }
    }

    return NextResponse.json({ success: true, message: "Emails sent successfully!" });
  } catch (error: any) {
    console.error("Email send API error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to send email. Please try again." },
      { status: 500 }
    );
  }
}
