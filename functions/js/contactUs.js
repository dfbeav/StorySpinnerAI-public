import { functions } from "../firebase";

const sgMail = require('@sendgrid/mail');

sgMail.setApiKey(functions.config().sendgrid.key);

exports.sendEmail = functions.https.onRequest(async (req, res) => {
    if (req.method !== 'POST') {
        return res.status(400).json({ message: 'Not allowed' })
    }

    const { email, message } = req.body;

    const msg = {
        to: 'dave@dbeav.pro' ,//'contact@storyspinnerai.com',
        from: email, // Change to your verified sender
        subject: 'StorySpinnerAI Customer | New Message from Contact Form',
        text: message,
    }

    try {
        await sgMail.send(msg);
        return res.status(200).json({ message: 'Email sent successfully.' });
    } catch (error) {
        console.error(error);
        if (error.response) {
            console.error(error.response.body)
        }
        return res.status(500).json({ message: 'Error in sending the email.' });
    }
});
