import axios from 'axios';
import React, { useState, useRef, useEffect, KeyboardEvent } from 'react';

interface ChatEntry {
  sender: 'user' | 'bot';
  text: string;
}

const Chat: React.FC = () => {
 const [userId, setUserId] = useState<string>('user123'); 
  const [message, setMessage] = useState<string>('');
  const [chatLog, setChatLog] = useState<ChatEntry[]>([]);
  const [loading, setLoading] = useState<boolean>(false); 
  const messagesEndRef = useRef<HTMLDivElement | null>(null); 

 
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatLog]);

 const sendMessage = async () => {
   if (!message.trim() || !userId.trim()) return;
setChatLog((log) => [...log, { sender: 'user', text: message }]);
    setMessage(''); 
    setLoading(true); 

    try {
      const res = await axios.post('http://localhost:3000/chat', {
        userId, 
        message,
      });

      const data = res.data;

      if (data.response) {
        setChatLog((log) => [...log, { sender: 'bot', text: data.response }]);
      } else {
        setChatLog((log) => [
          ...log,
          { sender: 'bot', text: ' No response from bot.' },
        ]);
      }
    } catch (err) {
      console.error('Axios error:', err);
      setChatLog((log) => [
        ...log,
        { sender: 'bot', text: 'Error contacting server.' },
      ]);
    } finally {
      setLoading(false); 
    }
  };

 
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !loading && message.trim() && userId.trim()) {
      sendMessage();
    }
  };

  return (
    <div className=" mx-auto mt-10 p-6 border border-gray-300 rounded-lg shadow-lg flex flex-col  bg-white">
      <h2 className="text-2xl font-bold text-center mb-4 text-blue-600">Multi-Tool Support Chatbot</h2>

      <div className="flex-grow overflow-y-auto border border-gray-200 rounded-md p-4 mb-4 bg-gray-50">
        {chatLog.length === 0 ? (
          <div className="text-center text-gray-500 mt-10">Start a conversation!</div>
        ) : (
          chatLog.map((entry, index) => (
            <div
              key={index}
              className={`mb-3 ${
                entry.sender === 'user' ? 'text-right' : 'text-left'
              }`}
            >
              <span
                className={`inline-block px-4 py-2 rounded-lg max-w-[70%] ${
                  entry.sender === 'user'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-300 text-gray-800'
                }`}
              >
                {entry.text}
              </span>
            </div>
          ))
        )}
        <div ref={messagesEndRef} /> 
      </div>

    
      <div className="flex">
        <input
          type="text"
          placeholder={loading ? 'Waiting for reply...' : 'Type your message...'}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading || !userId.trim()} 
          className="flex-grow px-4 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
        />
        <button
          onClick={sendMessage}
          disabled={loading || !message.trim() || !userId.trim()} 
          className={`px-6 py-2 font-semibold rounded-r-md transition-colors duration-200 ${
            loading || !message.trim() || !userId.trim()
              ? 'bg-blue-300 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Chat;