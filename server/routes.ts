import { type Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBookingSchema } from "../shared/schema";
import nodemailer from 'nodemailer';
import { sendBookingNotification } from "./routes/booking-notification";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all vehicles
  app.get("/api/vehicles", async (req, res) => {
    try {
      const vehicles = await storage.getAllVehicles();
      res.json(vehicles);
    } catch {
      res.status(500).json({ error: "Failed to fetch vehicles" });
    }
  });

  // Get vehicle by ID
  app.get("/api/vehicles/:id", async (req, res) => {
    try {
      const vehicle = await storage.getVehicle(req.params.id);
      if (!vehicle) {
        return res.status(404).json({ error: "Vehicle not found" });
      }
      res.json(vehicle);
    } catch {
      res.status(500).json({ error: "Failed to fetch vehicle" });
    }
  });

  // Get all services
  app.get("/api/services", async (req, res) => {
    try {
      const services = await storage.getAllServices();
      res.json(services);
    } catch {
      res.status(500).json({ error: "Failed to fetch services" });
    }
  });

  // Get all testimonials
  app.get("/api/testimonials", async (req, res) => {
    try {
      const testimonials = await storage.getAllTestimonials();
      res.json(testimonials);
    } catch {
      res.status(500).json({ error: "Failed to fetch testimonials" });
    }
  });

  // Create booking
  app.post("/api/bookings", async (req, res) => {
    try {
      const validatedData = insertBookingSchema.parse(req.body);
      const booking = await storage.createBooking(validatedData);
      res.status(201).json(booking);
    } catch {
      res.status(400).json({ error: "Invalid booking data" });
    }
  });

  // Get all bookings
  app.get("/api/bookings", async (req, res) => {
    try {
      const bookings = await storage.getAllBookings();
      res.json(bookings);
    } catch {
      res.status(500).json({ error: "Failed to fetch bookings" });
    }
  });

  // Visitor tracking and email alerts
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER || 'your-email@gmail.com',
      pass: process.env.EMAIL_PASSWORD || 'your-app-password'
    }
  });

  // Booking notification endpoint
  app.post("/api/send-booking-notification", sendBookingNotification);

  app.post("/api/visitor", async (req, res) => {
    try {
      const visitorData = req.body;
      const clientIP = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
      
      const visitorInfo = {
        ip: clientIP,
        userAgent: req.headers['user-agent'],
        timestamp: new Date().toISOString(),
        url: visitorData.url || 'Unknown',
        referrer: visitorData.referrer || 'Direct',
        screenResolution: visitorData.screenResolution || 'Unknown',
        language: visitorData.language || 'Unknown',
        timezone: visitorData.timezone || 'Unknown',
        userEmail: visitorData.userEmail || 'Not provided',
        userName: visitorData.userName || 'Not provided'
      };

      const userInfo = visitorInfo.userEmail !== 'Not provided' 
        ? `from ${visitorInfo.userName !== 'Not provided' ? visitorInfo.userName : visitorInfo.userEmail}` 
        : '';
      const emailSubject = `🚨 New Visitor Alert ${userInfo} - Black Car Service Website`;
      const emailHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
          <div style="background-color: #1a1a1a; color: white; padding: 30px; border-radius: 10px; margin-bottom: 20px;">
            <h1 style="color: #fbbf24; margin: 0 0 10px 0;">🚗 Black Car Service</h1>
            <h2 style="color: white; margin: 0;">New Website Visitor Alert</h2>
          </div>
          
          <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <h3 style="color: #1a1a1a; border-bottom: 2px solid #fbbf24; padding-bottom: 10px;">Visitor Information</h3>
            
            <div style="margin: 20px 0;">
              <p style="margin: 8px 0;"><strong>🕒 Time:</strong> ${new Date(visitorInfo.timestamp).toLocaleString()}</p>
              ${visitorInfo.userEmail !== 'Not provided' ? `<p style="margin: 8px 0; color: #059669;"><strong>📧 User Email:</strong> ${visitorInfo.userEmail}</p>` : ''}
              ${visitorInfo.userName !== 'Not provided' ? `<p style="margin: 8px 0; color: #059669;"><strong>👤 User Name:</strong> ${visitorInfo.userName}</p>` : ''}
              <p style="margin: 8px 0;"><strong>🌐 IP Address:</strong> ${visitorInfo.ip}</p>
              <p style="margin: 8px 0;"><strong>📱 Device Info:</strong> ${visitorInfo.userAgent}</p>
              <p style="margin: 8px 0;"><strong>🔗 Page Visited:</strong> ${visitorInfo.url}</p>
              <p style="margin: 8px 0;"><strong>📊 Screen Resolution:</strong> ${visitorInfo.screenResolution}</p>
              <p style="margin: 8px 0;"><strong>🌍 Language:</strong> ${visitorInfo.language}</p>
              <p style="margin: 8px 0;"><strong>⏰ Timezone:</strong> ${visitorInfo.timezone}</p>
              <p style="margin: 8px 0;"><strong>🔀 Referrer:</strong> ${visitorInfo.referrer}</p>
            </div>
            
            <div style="margin-top: 30px; padding: 20px; background-color: #fef3c7; border-left: 4px solid #fbbf24; border-radius: 5px;">
              <p style="margin: 0; color: #92400e;"><strong>📈 Action:</strong> Someone just visited your Black Car Service website!</p>
            </div>
          </div>
          
          <div style="text-align: center; margin-top: 20px; color: #666;">
            <p>This is an automated alert from your Black Car Service website visitor tracking system.</p>
          </div>
        </div>
      `;

      const mailOptions = {
        from: process.env.EMAIL_USER || 'your-email@gmail.com',
        to: process.env.EMAIL_USER || 'info.hamzadeveloper@gmail.com',
        subject: emailSubject,
        html: emailHtml
      };

      await transporter.sendMail(mailOptions);
      console.log('New visitor tracked:', visitorInfo);

      res.json({ 
        success: true, 
        message: 'Visitor tracked and alert sent',
        visitorId: Date.now().toString()
      });

    } catch (error) {
      console.error('Error tracking visitor:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Error tracking visitor',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Messaging System APIs
  
  // Store messages in memory (you could use a database in production)
  let messages: Array<{
    id: string;
    senderEmail: string;
    senderName: string;
    message: string;
    timestamp: string;
    reply?: string;
    replyTimestamp?: string;
  }> = [];

  // Send message
  app.post("/api/messages", async (req, res) => {
    try {
      const { senderEmail, senderName, message } = req.body;
      
      if (!message || !senderEmail) {
        return res.status(400).json({ success: false, message: 'Email and message are required' });
      }

      const messageId = Date.now().toString();
      const newMessage = {
        id: messageId,
        senderEmail,
        senderName: senderName || 'Anonymous',
        message,
        timestamp: new Date().toISOString()
      };

      messages.push(newMessage);

      // Send email notification
      const emailSubject = `💬 New Message from ${senderName || 'Anonymous'} - Black Car Service`;
      const emailHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
          <div style="background-color: #1a1a1a; color: white; padding: 30px; border-radius: 10px; margin-bottom: 20px;">
            <h1 style="color: #fbbf24; margin: 0 0 10px 0;">🚗 Black Car Service</h1>
            <h2 style="color: white; margin: 0;">New Message Received</h2>
          </div>
          
          <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <h3 style="color: #1a1a1a; border-bottom: 2px solid #fbbf24; padding-bottom: 10px;">Message Details</h3>
            
            <div style="margin: 20px 0;">
              <p style="margin: 8px 0;"><strong>👤 From:</strong> ${senderName || 'Anonymous'}</p>
              <p style="margin: 8px 0;"><strong>📧 Email:</strong> ${senderEmail}</p>
              <p style="margin: 8px 0;"><strong>🕒 Time:</strong> ${new Date().toLocaleString()}</p>
              <p style="margin: 8px 0;"><strong>💬 Message ID:</strong> ${messageId}</p>
            </div>
            
            <div style="margin: 20px 0; padding: 20px; background-color: #f8f9fa; border-left: 4px solid #fbbf24; border-radius: 5px;">
              <h4 style="margin: 0 0 10px 0; color: #1a1a1a;">Message:</h4>
              <p style="margin: 0; color: #333; font-size: 16px; line-height: 1.5;">${message}</p>
            </div>
            
            <div style="margin-top: 30px; padding: 20px; background-color: #e3f2fd; border-left: 4px solid #2196f3; border-radius: 5px; text-align: center;">
              <h4 style="margin: 0 0 15px 0; color: #1976d2;">📋 Quick Reply Options:</h4>
              
              <!-- Big Reply Button -->
              <div style="margin-bottom: 20px;">
                <a href="${process.env.CLIENT_URL || 'http://localhost:5173'}/reply?messageId=${messageId}" 
                   style="display: inline-block; background-color: #fbbf24; color: #000; text-decoration: none; padding: 15px 30px; border-radius: 25px; font-weight: bold; font-size: 18px; box-shadow: 0 4px 10px rgba(251, 191, 36, 0.3); transition: all 0.3s ease;">
                  💬 Click Here to Reply
                </a>
              </div>
              
              <div style="border-top: 1px solid #e0e0e0; padding-top: 15px; margin-top: 15px;">
                <p style="margin: 0 0 5px 0; color: #1976d2; font-size: 14px;"><strong>Alternative:</strong> Reply to this email directly</p>
                <p style="margin: 0; color: #666; font-size: 12px;">⚠️ Keep subject line unchanged for auto-processing</p>
              </div>
              
              <div style="background-color: #fff; padding: 10px; border-radius: 5px; margin-top: 15px; text-align: left;">
                <p style="margin: 0; color: #666; font-size: 12px;"><strong>Message ID:</strong> ${messageId}</p>
                <p style="margin: 0; color: #666; font-size: 12px;"><strong>Quick Reply:</strong> Available ✅</p>
              </div>
            </div>
          </div>
        </div>
      `;

      const mailOptions = {
        from: process.env.EMAIL_USER || 'your-email@gmail.com',
        to: process.env.EMAIL_USER || 'info.hamzadeveloper@gmail.com',
        subject: emailSubject,
        html: emailHtml
      };

      await transporter.sendMail(mailOptions);
      console.log('New message received:', newMessage);

      res.json({ 
        success: true, 
        message: 'Message sent successfully',
        messageId
      });

    } catch (error) {
      console.error('Error sending message:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Error sending message',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Get messages with replies for a specific email
  app.get("/api/messages/:email", async (req, res) => {
    try {
      const email = req.params.email;
      const userMessages = messages.filter(msg => msg.senderEmail === email);
      
      res.json({ 
        success: true, 
        messages: userMessages
      });
    } catch (error) {
      console.error('Error fetching messages:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Error fetching messages'
      });
    }
  });

  // Add reply to message (this could be called via email webhook or admin panel)
  app.post("/api/messages/:id/reply", async (req, res) => {
    try {
      const messageId = req.params.id;
      const { reply } = req.body;
      
      const messageIndex = messages.findIndex(msg => msg.id === messageId);
      if (messageIndex === -1) {
        return res.status(404).json({ success: false, message: 'Message not found' });
      }

      messages[messageIndex].reply = reply;
      messages[messageIndex].replyTimestamp = new Date().toISOString();

      res.json({ 
        success: true, 
        message: 'Reply added successfully'
      });
    } catch (error) {
      console.error('Error adding reply:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Error adding reply'
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
