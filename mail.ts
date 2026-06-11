import nodemailer from 'nodemailer';

interface InquiryData {
  name: string;
  email?: string;
  phone: string;
  service: string;
  message: string;
  visaType?: string;
  subject?: string;
  visitorIp?: string;
}

const getTransporter = () => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error('Missing Email Environment Variables');
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS?.replace(/\s+/g, ''), // Removes spaces from App Password
    },
  });
};

export async function sendInquiryEmail(data: InquiryData, retries = 3) {
  const { name, email, phone, service, message, visaType, subject, visitorIp } = data;
  const timestamp = new Date().toLocaleString('en-BD', { timeZone: 'Asia/Dhaka' });
  const transporter = getTransporter();

  const mailOptions = {
    from: `"Zeeshan Travel Website" <${process.env.EMAIL_USER}>`,
    to: 'travelzeeshan0@gmail.com',
    replyTo: email || undefined,
    subject: `[Website Inquiry] ${subject || service} - ${name}`,
    html: `
        <div style="font-family: Arial, sans-serif; color: #333; max-width: 600px; border: 1px solid #eee; padding: 20px;">
          <h2 style="color: #0a1e3c; border-bottom: 2px solid #d4af37; padding-bottom: 10px;">New Inquiry Received</h2>
          <p><strong>Submission Date:</strong> ${timestamp}</p>
          <p><strong>Full Name:</strong> ${name}</p>
          <p><strong>Email Address:</strong> ${email || 'Not provided'}</p>
          <p><strong>Phone Number:</strong> ${phone}</p>
          <p><strong>Country of Interest:</strong> ${service}</p>
          <p><strong>Visitor IP:</strong> ${visitorIp || 'Unknown'}</p>
          <div style="margin-top: 20px;">
            <strong>Message:</strong>
            <p style="background: #f9f9f9; padding: 15px; border-left: 4px solid #1a4a8a; border-radius: 4px; white-space: pre-wrap;">${message}</p>
          </div>
          <hr />
          <p style="font-size: 12px; color: #777;">This automated email was sent from the Zeeshan Travel & Tourism contact form.</p>
        </div>
      `,
  };

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const info = await transporter.sendMail(mailOptions);
      console.log('Inquiry email sent successfully:', info.messageId);
      return info;
    } catch (error) {
      if (attempt === retries) {
        console.error('Final Nodemailer Error:', error);
        throw new Error('Failed to send email notification.');
      }
      console.warn(`Email attempt ${attempt} failed, retrying...`);
      await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
    }
  }
}