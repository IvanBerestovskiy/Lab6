require('dotenv').config();
const express = require('express');
const path = require('path');
const nodemailer = require('nodemailer');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

app.post('/api/contact', async (req, res) => {
    const { name, email, subject, message } = req.body;

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.RECEIVER_EMAIL,
        subject: `[LAB6] ${subject}`,
        text: `Від: ${name} (${email})\n\nПовідомлення:\n${message}`
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log("Лист успішно надіслано через Gmail!");
        res.status(200).json({ message: 'Лист успішно надіслано!' });
    } catch (error) {
        console.error("Помилка відправки:", error);
        res.status(500).json({ message: 'Помилка сервера при відправці.' });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Сервер працює на http://localhost:${PORT}`);
});