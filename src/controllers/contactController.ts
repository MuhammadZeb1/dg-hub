import { Request, Response } from 'express';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

export const sendContactEmail = async (req: Request, res: Response) => {
    // 1. Capture dynamic data from the form
    const { firstName, lastName, email, company, phone, message, subject } = req.body;

    // 2. Setup the "Mailman" (Transporter)
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        }
    });

    // 3. Create a professional HTML template
    const htmlContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #eee; padding: 20px;">
            <h2 style="color: #2e7d32; border-bottom: 2px solid #2e7d32; padding-bottom: 10px;">
                New Contact Form Submission
            </h2>
            <p><strong>From:</strong> ${firstName} ${lastName} (${email})</p>
            <p><strong>Company:</strong> ${company || 'Not Provided'}</p>
            <p><strong>Phone:</strong> ${phone || 'Not Provided'}</p>
            <p><strong>Subject:</strong> ${subject}</p>
            <div style="background-color: #f4f4f4; padding: 15px; border-radius: 5px; margin-top: 15px;">
                <strong>Message:</strong><br/>
                ${message}
            </div>
            <footer style="margin-top: 20px; font-size: 11px; color: #888;">
                This email was generated from the DG-Hub website contact form.
            </footer>
        </div>
    `;

    // 4. Configure the specific mail details
    const mailOptions = {
        from: `"${firstName} ${lastName}" <${process.env.EMAIL_USER}>`, 
        to: process.env.CONTACT_RECEIVER, // This is your business address
        replyTo: email, // IMPORTANT: This is the user's email from the form
        subject: `Website Inquiry: ${subject}`,
        html: htmlContent
    };

    // 5. Send the email and handle response
    try {
        await transporter.sendMail(mailOptions);
        return res.status(200).json({ 
            success: true, 
            message: "Your message has been sent to our team!" 
        });
    } catch (error) {
        console.error("Nodemailer Error:", error);
        return res.status(500).json({ 
            success: false, 
            message: "There was a problem sending your message. Please try again later." 
        });
    }
};