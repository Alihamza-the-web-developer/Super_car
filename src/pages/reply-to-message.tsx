import { useState, useEffect } from 'react';
// import { useLocation } from 'wouter';

// interface MessageDetails {
//   id: string;
//   senderEmail: string;
//   senderName: string;
//   message: string;
//   timestamp: string;
// }

export default function ReplyToMessage() {
  // const [location] = useLocation();
  const [messageId, setMessageId] = useState('');
  const [replyText, setReplyText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  // const [messageDetails, setMessageDetails] = useState<MessageDetails | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    // Get message ID from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const idFromUrl = urlParams.get('messageId');
    if (idFromUrl) {
      setMessageId(idFromUrl);
      loadMessageDetails(idFromUrl);
    }
  }, []);

  const loadMessageDetails = async (id: string) => {
    // Since we don't have a direct API to get single message details,
    // we'll display the ID for now. In a real system, you'd fetch message details.
    console.log('Loading details for message:', id);
  };

  const sendReply = async () => {
    if (!messageId.trim() || !replyText.trim()) {
      alert('Please enter both Message ID and your reply');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`/api/messages/${messageId}/reply`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ reply: replyText.trim() })
      });

      const result = await response.json();
      
      if (result.success) {
        setSuccess(true);
        setReplyText('');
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

  if (success) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md text-center">
          <div className="mb-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-check text-green-600 text-2xl"></i>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Reply Sent!</h2>
            <p className="text-gray-600">
              Your reply has been sent successfully. The customer will see it in their chat on the website.
            </p>
          </div>
          
          <button
            onClick={() => window.close()}
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-medium py-2 px-6 rounded-lg transition-colors"
          >
            Close Window
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-2xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center mr-3">
              <i className="fas fa-reply text-black text-lg"></i>
            </div>
            <h1 className="text-3xl font-bold text-gray-800">Reply to Customer Message</h1>
          </div>
          <p className="text-gray-600">
            Send a reply that will appear in the customer's chat on your website
          </p>
        </div>

        {/* Reply Form */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white px-6 py-4">
            <h2 className="text-xl font-bold flex items-center">
              <i className="fas fa-comments mr-2"></i>
              Black Car Service - Customer Reply
            </h2>
          </div>

          <div className="p-6">
            {/* Message ID Section */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Message ID
              </label>
              <input
                type="text"
                value={messageId}
                onChange={(e) => setMessageId(e.target.value)}
                placeholder="Enter message ID from email..."
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-yellow-400 bg-gray-50"
                disabled={!!new URLSearchParams(window.location.search).get('messageId')}
              />
              {messageId && (
                <p className="text-sm text-green-600 mt-1">
                  <i className="fas fa-check mr-1"></i>
                  Message ID loaded
                </p>
              )}
            </div>

            {/* Customer Info Display (if we had message details) */}
            <div className="mb-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-400">
              <h3 className="font-semibold text-blue-800 mb-2">
                <i className="fas fa-info-circle mr-1"></i>
                About This Reply
              </h3>
              <p className="text-blue-700 text-sm">
                Your reply will be posted to the customer's chat interface on your website. 
                They will see it as a message from "Black Car Service" with a timestamp.
              </p>
            </div>

            {/* Reply Text Area */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Reply
              </label>
              <textarea
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Type your reply to the customer here..."
                rows={6}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-yellow-400 resize-none"
              />
              <p className="text-sm text-gray-500 mt-1">
                {replyText.length}/500 characters
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={sendReply}
                disabled={isLoading || !messageId.trim() || !replyText.trim()}
                className="flex-1 bg-yellow-400 hover:bg-yellow-500 disabled:bg-gray-300 disabled:cursor-not-allowed text-black font-medium py-3 px-6 rounded-lg transition-colors flex items-center justify-center"
              >
                {isLoading ? (
                  <>
                    <i className="fas fa-spinner fa-spin mr-2"></i>
                    Sending Reply...
                  </>
                ) : (
                  <>
                    <i className="fas fa-paper-plane mr-2"></i>
                    Send Reply to Customer
                  </>
                )}
              </button>
              
              <button
                onClick={() => window.close()}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>

        {/* Help Section */}
        <div className="mt-8 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
          <h4 className="font-semibold text-yellow-800 mb-2">
            <i className="fas fa-lightbulb mr-1"></i>
            How This Works
          </h4>
          <ul className="text-sm text-yellow-700 space-y-1">
            <li>• Your reply will appear instantly in the customer's chat</li>
            <li>• The customer will see it as a message from "Black Car Service"</li>
            <li>• You can have back-and-forth conversations this way</li>
            <li>• All messages are stored and trackable</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
