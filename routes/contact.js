const express = require('express');
const nodemailer = require('nodemailer');
const router = express.Router();

router.post('/', async (req, res) => {
    const { name, email, message } = req.body;

    try {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        await transporter.sendMail({
            from: `"${name}" <${email}>`,
            to: process.env.EMAIL_USER,
            subject: `Portfolio Contact from ${name}`,
            text: `
You've received a new message from your portfolio contact form.

Name: ${name}
Email: ${email}

Message:
${message}
            `.trim()
        });

        res.status(200).json({ success: true, message: 'Message sent!' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Failed to send email' });
    }
});

module.exports = router;
