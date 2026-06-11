const nodemailer = require('nodemailer');

module.exports = async (req, res) => {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    const { name, email, phone, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ success: false, error: "Missing required fields" });
    }

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'travelzeeshan0@gmail.com',
            pass: 'knap uwbq fflb zksy' 
        }
    });

    const mailOptions = {
        from: `"${name}" <travelzeeshan0@gmail.com>`,
        to: 'travelzeeshan0@gmail.com',
        replyTo: email,
        subject: `New Website Inquiry from: ${name}`,
        text: `
            Website Contact Form Submission:
            --------------------------------
            Name: ${name}
            Email: ${email}
            Phone: ${phone}
            
            Message:
            ${message}
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        return res.status(200).json({ success: true });
    } catch (error) {
        return res.status(500).json({ success: false, error: error.message });
    }
};