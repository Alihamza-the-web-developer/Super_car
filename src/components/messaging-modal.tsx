import { useState, useEffect } from 'react';

interface Message {
  id: string;
  senderEmail: string;
  senderName: string;
  message: string;
  timestamp: string;
  reply?: string;
  replyTimestamp?: string;
}

interface MessagingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MessagingModal({ isOpen, onClose }: MessagingModalProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userName, setUserName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasUserInfo, setHasUserInfo] = useState(false);

  // Load existing messages when modal opens
  // const has user intfo st has user inf const {messages == function == click}
  // this will be work in our set user inf cosnt message funtion 
  // use effet api los loading set has user info use state falstr seice 
  // api/services email == emial services html css js react next.js node.js express mongodb mongoose postman prisma tailwindcss
  useEffect(() => {
    if (isOpen && userEmail) {
      loadMessages();
      
      // Auto-refresh messages every 30 seconds when modal is open
      // this is will be work in our 
      // use effect api / services email email sercies html css js react next.js node.js express mongodb mongoose postman prisma tailwindcss
      const interval = setInterval(loadMessages, 30000);
      return () => clearInterval(interval);
    }
  }, [isOpen, userEmail]);

  // Check if user info is already stored
  // when modal work so our website is open and this server name is localhsot
  // when modal woork so our website is open inter const this will storage .ts ui / hmr update 
 //  server name localhost is website is clear inter val lthis will stoag e.ts ui ,. hr m 
 // server name user emila clzar inter val interval load messages sercies html css js  let variable node.js open is 
  useEffect(() => {
    const storedEmail = sessionStorage.getItem('user_email');
    const storedName = sessionStorage.getItem('user_name');
    if (storedEmail) {
      setUserEmail(storedEmail);
      setUserName(storedName || '');
      setHasUserInfo(true);
    }
  }, []);

  const loadMessages = async () => {
    try {
      // Load messages from localStorage first
      const storedMessages = localStorage.getItem(`messages_${userEmail}`);
      if (storedMessages) {
        setMessages(JSON.parse(storedMessages));
      }
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim() || !userEmail.trim()) return;

    setIsLoading(true);
    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          senderEmail: userEmail,
          senderName: userName,
          message: newMessage.trim()
        })
      });

      const result = await response.json();
      if (result.success) {
        setNewMessage('');
        // Store user info for future use
        sessionStorage.setItem('user_email', userEmail);
        sessionStorage.setItem('user_name', userName);
        
        // Store message in localStorage
        const messageToStore = result.data || {
          id: result.messageId,
          senderEmail: userEmail,
          senderName: userName,
          message: newMessage.trim(),
          timestamp: new Date().toISOString()
        };
        
        const existingMessages = localStorage.getItem(`messages_${userEmail}`);
        const messagesList = existingMessages ? JSON.parse(existingMessages) : [];
        messagesList.push(messageToStore);
        localStorage.setItem(`messages_${userEmail}`, JSON.stringify(messagesList));
        
        // Reload messages to show the new one
        await loadMessages();
      } else {
        alert('Failed to send message: ' + result.message);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Failed to send message. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUserInfoSubmit = () => {
    if (userEmail.trim()) {
      setHasUserInfo(true);
      loadMessages();
    }
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleString();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end justify-end p-4">
      <div className="bg-white rounded-lg shadow-2xl w-96 h-96 flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white px-4 py-3 rounded-t-lg flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <i className="fas fa-comments text-yellow-400"></i>
            <h3 className="font-semibold">Message Black Car Service</h3>
          </div>
          <button
            onClick={onClose}
            className="text-gray-300 hover:text-white transition-colors"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>

        {!hasUserInfo ? (
          /* User Info Form */
          <div className="p-4 flex flex-col space-y-4 flex-1">
            <h4 className="text-lg font-semibold text-gray-800">Get in touch!</h4>
            <p className="text-sm text-gray-600">
              Please provide your details to start a conversation.
            </p>
            <input
              type="email"
              placeholder="Your email address"
              value={userEmail}
              onChange={(e) => setUserEmail(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-yellow-400"
            />
            <input
              type="text"
              placeholder="Your name (optional)"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-yellow-400"
            />
            <button
              onClick={handleUserInfoSubmit}
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-medium py-2 px-4 rounded-lg transition-colors"
            >
              Start Conversation
            </button>
          </div>
        ) : (
          <>
            {/* Messages Area */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-gray-50">
              {messages.length === 0 ? (
                <div className="text-center text-gray-500 text-sm">
                  <p>No messages yet. Start a conversation!</p>
                </div>
              ) : (
                messages.map((msg) => (
                  <div key={msg.id} className="space-y-2">
                    {/* User Message */}
                    <div className="flex justify-end">
                      <div className="bg-yellow-400 text-black rounded-lg px-3 py-2 max-w-xs">
                        <p className="text-sm">{msg.message}</p>
                        <p className="text-xs opacity-70 mt-1">{formatTime(msg.timestamp)}</p>
                      </div>
                    </div>
                    
                    {/* Admin Reply */}
                    {msg.reply && (
                      <div className="flex justify-start">
                        <div className="bg-white border rounded-lg px-3 py-2 max-w-xs">
                          <div className="flex items-center space-x-1 mb-1">
                            <i className="fas fa-user-tie text-xs text-blue-600"></i>
                            <span className="text-xs text-blue-600 font-medium">Black Car Service</span>
                          </div>
                          <p className="text-sm text-gray-800">{msg.reply}</p>
                          <p className="text-xs text-gray-500 mt-1">{formatTime(msg.replyTimestamp!)}</p>
                        </div>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t bg-white">
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder="Type your message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-yellow-400"
                  disabled={isLoading}
                />
                <button
                  onClick={sendMessage}
                  disabled={isLoading || !newMessage.trim()}
                  className="bg-yellow-400 hover:bg-yellow-500 disabled:bg-gray-300 disabled:cursor-not-allowed text-black font-medium px-4 py-2 rounded-lg transition-colors flex items-center space-x-1"
                >
                  {isLoading ? (
                    <i className="fas fa-spinner fa-spin"></i>
                  ) : (
                    <i className="fas fa-paper-plane"></i>
                  )}
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Messages are sent to our support team. We'll reply as soon as possible!
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
