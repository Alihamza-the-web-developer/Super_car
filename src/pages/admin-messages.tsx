import { useState, useEffect } from 'react';
import Navbar from "@/components/navbar";

// interface Message {
//   id: string;
//   senderEmail: string;
//   senderName: string;
//   message: string;
//   timestamp: string;
//   reply?: string;
//   replyTimestamp?: string;
// }

export default function AdminMessages() {
  // const [messages, setMessages] = useState<Message[]>([]);
  // const [replyText, setReplyText] = useState<{ [key: string]: string }>({});
  const [isLoading, setIsLoading] = useState(false);

  // This is a simple demo - in production you'd want proper authentication
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      loadAllMessages();
    }
  }, [isAuthenticated]);

  const loadAllMessages = async () => {
    try {
      // Since we don't have an admin endpoint, we'll need to make this work differently
      // For now, let's create a simple demo approach
      console.log('Loading messages...');
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  };

  const handleLogin = () => {
    // Simple demo authentication - in production use proper auth
    if (password === 'admin123') {
      setIsAuthenticated(true);
    } else {
      alert('Incorrect password');
    }
  };

  const sendReply = async (messageId: string, reply?: string) => {
    if (!reply?.trim()) return;

    setIsLoading(true);
    try {
      const response = await fetch(`/api/messages/${messageId}/reply`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ reply: reply?.trim() })
      });

      const result = await response.json();
      if (result.success) {
        alert('Reply sent successfully! The user will see your message in their chat.');
      } else {
        alert('Failed to send reply: ' + result.message);
      }
    } catch (error) {
      console.error('Error sending reply:', error);
      alert('Failed to send reply. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // const formatTime = (timestamp: string) => {
  //   return new Date(timestamp).toLocaleString();
  // };
  // Keep formatTime for potential future use

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-lg w-96">
          <h2 className="text-2xl font-bold text-center mb-6">Admin Login</h2>
          <p className="text-gray-600 mb-4 text-center">
            Enter password to access message management
          </p>
          <input
            type="password"
            placeholder="Admin password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:outline-none focus:border-yellow-400"
          />
          <button
            onClick={handleLogin}
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-medium py-2 px-4 rounded-lg transition-colors"
          >
            Login
          </button>
          <p className="text-sm text-gray-500 mt-4 text-center">
            Demo password: admin123
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white px-6 py-4">
              <h1 className="text-2xl font-bold">Message Management</h1>
              <p className="text-gray-300">Reply to customer messages</p>
            </div>

            <div className="p-6">
              <div className="mb-6">
                <h2 className="text-lg font-semibold mb-4">How to Reply to Messages:</h2>
                <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
                  <ol className="list-decimal ml-4 space-y-2 text-sm">
                    <li>When someone sends a message, you'll receive an email notification</li>
                    <li>The email contains a <strong>Message ID</strong></li>
                    <li>Use the form below to send a reply by entering the Message ID and your response</li>
                    <li>Your reply will appear in the user's chat interface on the website</li>
                  </ol>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold mb-4">Send Reply</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message ID (from email notification)
                    </label>
                    <input
                      type="text"
                      placeholder="Enter message ID..."
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-yellow-400"
                      id="messageId"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Reply
                    </label>
                    <textarea
                      placeholder="Type your reply here..."
                      rows={4}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-yellow-400"
                      id="replyText"
                    />
                  </div>

                  <button
                    onClick={() => {
                      const messageId = (document.getElementById('messageId') as HTMLInputElement)?.value;
                      const reply = (document.getElementById('replyText') as HTMLTextAreaElement)?.value;
                      if (messageId && reply) {
                        sendReply(messageId, reply);
                        // Clear the form
                        (document.getElementById('messageId') as HTMLInputElement).value = '';
                        (document.getElementById('replyText') as HTMLTextAreaElement).value = '';
                      } else {
                        alert('Please fill in both Message ID and Reply');
                      }
                    }}
                    disabled={isLoading}
                    className="bg-yellow-400 hover:bg-yellow-500 disabled:bg-gray-300 text-black font-medium py-2 px-6 rounded-lg transition-colors"
                  >
                    {isLoading ? 'Sending...' : 'Send Reply'}
                  </button>
                </div>
              </div>

              <div className="mt-8">
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
                  <h4 className="font-semibold text-yellow-800 mb-2">Email Integration Tips:</h4>
                  <ul className="list-disc ml-4 text-sm text-yellow-700 space-y-1">
                    <li>Check your email for new message notifications</li>
                    <li>Copy the Message ID from the email</li>
                    <li>Use this form to send replies</li>
                    <li>Users will see your replies instantly on the website</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
