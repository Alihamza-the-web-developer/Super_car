import { useState } from 'react';
import MessagingModal from './messaging-modal';

export default function MessagingFloatingButton() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button 
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-6 right-6 bg-yellow-400 hover:bg-yellow-500 text-black rounded-full p-4 shadow-luxury transition-luxury z-50 group"
        aria-label="Send us a message"
        data-testid="messaging-button"
      >
        <i className="fas fa-comments text-2xl"></i>
        
        {/* Tooltip */}
        <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-black text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-luxury pointer-events-none">
          Send us a message
          <div className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-black"></div>
        </div>
      </button>

      <MessagingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
}

