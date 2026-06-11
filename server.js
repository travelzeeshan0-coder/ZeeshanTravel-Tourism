const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const bodyParser = require('body-parser');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(helmet()); // সিকিউরিটি হেডার সেট করে

// নির্দিষ্ট ডোমেইন থেকে রিকোয়েস্ট গ্রহণ করার জন্য CORS কনফিগারেশন
const allowedOrigins = [
    'http://localhost:5500', 
    'http://127.0.0.1:5500', 
    'https://zeeshan-travel-api.onrender.com' // আপনার আসল ওয়েবসাইট ইউআরএল এখানে দিন
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.indexOf(origin) !== -1 || origin.startsWith('http://192.168.')) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    }
}));

app.use(bodyParser.json());

// ইমেইল লিমিটিং (প্রতি ১০ মিনিটে ৫টি বেশি রিকোয়েস্ট নয়)
const contactLimiter = rateLimit({
    windowMs: 10 * 60 * 1000, 
    max: 5,
    message: { success: false, error: "Too many requests, please try again later." }
});

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'travelzeeshan0@gmail.com',
        pass: process.env.EMAIL_PASS // সিকিউরিটির জন্য পাসওয়ার্ড সরাসরি কোডে রাখা হয়নি
    }
});

// সার্ভার চালু আছে কি না চেক করার জন্য রুট
app.get('/', (req, res) => {
    res.send('Zeeshan Travel Email Server is Running!');
});

// API Endpoint
app.post('/api/contact', contactLimiter, (req, res) => {
    const { name, email, phone, message } = req.body;

    // উন্নত ইনপুট ভ্যালিডেশন
    if (!name || !email || !message || name.length > 100 || message.length > 2000) {
        return res.status(400).json({ success: false, error: "Missing required fields" });
    }

    // এনভায়রনমেন্ট ভেরিয়েবল চেক
    if (!process.env.EMAIL_PASS) {
        console.error("EMAIL_PASS is not set in environment variables.");
        return res.status(500).json({ success: false, error: "Server configuration error" });
    }

    const mailOptions = {
        from: `"Zeeshan Travel Security" <travelzeeshan0@gmail.com>`, 
        to: 'travelzeeshan0@gmail.com',   // যেখানে ইমেইল যাবে
        replyTo: email.replace(/[\r\n]/g, ''), // হেডার ইনজেকশন প্রতিরোধ
        subject: `[REQ-${Date.now()}] New Inquiry from ${name}`, // Epoch Time ব্যবহার করে একদম ইউনিক সাবজেক্ট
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

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.error("Email Error:", error);
            return res.status(500).json({ success: false, error: error.message });
        }
        console.log("Email sent: " + info.response);
        res.status(200).json({ success: true, message: 'Email sent successfully!' });
    });
});

app.listen(port, '0.0.0.0', () => {
    console.log(`Email server running at http://localhost:${port} and on your network.`);
});