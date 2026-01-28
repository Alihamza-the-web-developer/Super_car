import imaps from 'imap-simple';
import { simpleParser } from 'mailparser';

const POLL_INTERVAL_MS = 60000; // 60 seconds

export async function startGmailReplyWatcher(apiBaseUrl: string) {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
    console.log('⚠️ Gmail watcher skipped: Missing EMAIL_USER or EMAIL_PASSWORD');
    return;
  }

  const config = {
    imap: {
      user: process.env.EMAIL_USER,
      password: process.env.EMAIL_PASSWORD,
      host: process.env.IMAP_HOST || 'imap.gmail.com',
      port: Number(process.env.IMAP_PORT || 993),
      tls: (process.env.IMAP_SECURE || 'true') === 'true',
      authTimeout: 10000,
      tlsOptions: { rejectUnauthorized: false },
    },
  };

  try {
    console.log('🔄 Starting Gmail reply watcher...');
    
    const processNewEmails = async () => {
      let connection;
      try {
        connection = await imaps.connect(config);
        await connection.openBox('INBOX');

        // Look for unseen emails
        // 
        const searchCriteria = ['UNSEEN'];
        const fetchOptions = { bodies: ['HEADER', 'TEXT'], markSeen: true };
        const results = await connection.search(searchCriteria, fetchOptions);

        console.log(`📧 Found ${results.length} new emails`);

        for (const res of results) {
          try {
            const all = res.parts?.find((p: any) => p.which === 'TEXT');
            const headerPart = res.parts?.find((p: any) => p.which === 'HEADER');

            if (!all || !all.body) continue;

            const rawEmail = all.body;
            const rawHeader = headerPart?.body || {};
            
            // Get subject
            const subject = Array.isArray(rawHeader.subject) 
              ? rawHeader.subject[0] 
              : rawHeader.subject || '';

            // Parse the email
            const parsed = await simpleParser(rawEmail);
            let emailText = (parsed.text || '').trim();

            // Look for message ID in the email content or subject
            // We include "Message ID: <id>" in our email template
            const messageIdMatch = 
              emailText.match(/Message ID:\s*(\d+)/i) ||
              subject.match(/Message ID[:\s]*(\d+)/i);

            if (!messageIdMatch) {
              console.log('📧 Email without message ID found, skipping');
              continue;
            }

            const messageId = messageIdMatch[1];

            // Clean up the reply text
            // Remove quoted content, signatures, etc.
            let replyText = emailText
              .split('\\n')
              .filter(line => {
                const trimmed = line.trim();
                // Skip empty lines, quoted content, and system messages
                return trimmed && 
                       !trimmed.startsWith('>') && 
                       !trimmed.startsWith('On ') && 
                       !trimmed.toLowerCase().includes('original message') &&
                       !trimmed.toLowerCase().includes('message id:') &&
                       !trimmed.toLowerCase().includes('auto-reply:') &&
                       !trimmed.toLowerCase().includes('black car service');
              })
              .slice(0, 10) // Take first 10 lines max
              .join('\\n')
              .trim();

            if (!replyText) {
              console.log(`📧 Empty reply content for message ${messageId}, skipping`);
              continue;
            }

            // Limit reply length
            if (replyText.length > 500) {
              replyText = replyText.substring(0, 500) + '...';
            }

            console.log(`📧 Processing reply for message ID: ${messageId}`);
            console.log(`💬 Reply content: ${replyText.substring(0, 100)}${replyText.length > 100 ? '...' : ''}`);

            // Send reply to our API
            const response = await fetch(`${apiBaseUrl}/api/messages/${messageId}/reply`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ reply: replyText })
            });

            const result = await response.json();
            
            if (result.success) {
              console.log(`✅ Reply processed successfully for message ${messageId}`);
            } else {
              console.log(`❌ Failed to process reply for message ${messageId}:`, result.message);
            }
          } catch (emailError) {
            console.error('❌ Error processing individual email:', emailError);
          }
        }

        await connection.end();
      } catch (err) {
        console.error('❌ Gmail watcher error:', err);
        if (connection) {
          try {
            await connection.end();
          } catch (e) {
            // Ignore cleanup errors
          }
        }
      }
    };

    // Initial check
    await processNewEmails();

    // Set up periodic polling
    const interval = setInterval(processNewEmails, POLL_INTERVAL_MS);

    console.log(`📧 Gmail reply watcher started successfully! Checking every ${POLL_INTERVAL_MS / 1000} seconds.`);
    console.log('📋 To reply to messages: Simply reply to the notification emails you receive!');

    // Cleanup on process exit
    process.on('SIGINT', () => {
      clearInterval(interval);
      console.log('📧 Gmail watcher stopped.');
    });

  } catch (err) {
    console.error('❌ Failed to start Gmail reply watcher:', err);
    console.log('💡 Make sure your Gmail credentials are correct in the .env file');
  }
}
