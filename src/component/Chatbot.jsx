import 'bootstrap-icons/font/bootstrap-icons.css';
import { useState } from 'react';

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');

  return (
    <>
      {!open && (
        <div className="fixed bottom-6 right-6 z-50">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="w-16 h-16 rounded-full bg-black text-white shadow-lg border-0 flex items-center justify-center"
          >
            <i className="bi bi-stars text-2xl"></i>
          </button>
        </div>
      )}

      {open && (
        <div className="fixed bottom-6 right-6 z-50 w-96 h-[500px] max-w-[calc(100vw-3rem)] bg-white text-white rounded-2xl shadow-xl overflow-hidden flex flex-col opacity-90">
          {/* Header */}
          <div className="flex items-center justify-between bg-black border-b border-gray-600 px-5 py-4">
            <h2 className="font-semibold">AI Study Assistant</h2>

            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-white text-2xl"
            >
              &times;
            </button>
          </div>

          {/* Chat Body */}
          <div className="flex-1 overflow-y-auto p-4">
            <p className="bg-black text-white rounded-lg p-3 ">
              Hello! How can I help you?
            </p>
          </div>

          {/* Input + Send Button */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!message.trim()) return;

              console.log(message);
              setMessage('');
            }}
            className="flex items-center gap-2 border-t border-gray-700 bg-black p-3"
          >
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message..."
              className="min-w-0 flex-1 rounded-full border border-gray-600 bg-black px-4 py-3 text-white placeholder-gray-400 outline-none focus:border-white"
            />

            <button
              type="submit"
              className="w-11 h-11 shrink-0 rounded-full bg-white text-black flex items-center justify-center"
            >
              <i className="bi bi-send-fill"></i>
            </button>
          </form>
        </div>
      )}
    </>
  );
}

export default Chatbot;
