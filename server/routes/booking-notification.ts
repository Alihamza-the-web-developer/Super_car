import { Request, Response } from 'express';
import nodemailer from 'nodemailer';

export const sendBookingNotification = async (req: Request, res: Response) => {
  try {
    const {
      customerName,
      customerEmail,
      customerPhone,
      pickupLocation,
      dropoffLocation,
      carName,
      carPrice,
      paymentId
    } = req.body;

    // Create email transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
      }
    });

    // Format the email content
    const emailContent = `
      <h1>New Booking Notification</h1>
      <p>A new booking has been made through the website.</p>
      
      <h2>Customer Details:</h2>
      <ul>
        <li><strong>Name:</strong> ${customerName}</li>
        <li><strong>Email:</strong> ${customerEmail}</li>
        <li><strong>Phone:</strong> ${customerPhone || 'Not provided'}</li>
      </ul>
      
      <h2>Booking Details:</h2>
      <ul>
        <li><strong>Vehicle:</strong> ${carName}</li>
        <li><strong>Price:</strong> $${carPrice}</li>
        <li><strong>Pickup Location:</strong> ${pickupLocation}</li>
        <li><strong>Dropoff Location:</strong> ${dropoffLocation}</li>
      </ul>
      
      <h2>Payment Information:</h2>
      <ul>
        <li><strong>Payment ID:</strong> ${paymentId}</li>
      </ul>
      
      <p>Please contact the customer to confirm their booking.</p>
    `;

    // Send email
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Send to the notification email (same as sender in this case)
      subject: `New Booking: ${carName} for ${customerName}`,
      html: emailContent
    });

    res.status(200).json({ success: true, message: 'Booking notification sent successfully' });
  } catch (error) {
    console.error('Error sending booking notification:', error);
    res.status(500).json({ success: false, message: 'Failed to send booking notification' });
  }
};