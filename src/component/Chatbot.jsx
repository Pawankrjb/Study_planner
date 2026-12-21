import 'bootstrap-icons/font/bootstrap-icons.css';
import { useState } from 'react';
import api from '../api';

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const handleSubmit = async (e) => {
    e.preventDefault();
    const content = message.trim();
    if (!content || loading) return;
    const nextMessages = [...messages, { role: 'user', content }];
    setMessages(nextMessages);
    setMessage('');
    setLoading(true);
    setError('');
    try {
      const { data } = await api.post('/chat', { messages: nextMessages.slice(-21) });
      setMessages((current) => [
        ...current,
        { role: 'assistant', content: data.reply },
      ]);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Unable to get a response. Please try again.',
      );
      setMessages(messages);
      setMessage(content);
    } finally {
      setLoading(false);
    }
  };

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
            {messages.map((item, index) => (
              <p
                key={index}
                className={
                  item.role === 'user'
                    ? 'bg-gray-200 text-black rounded-lg p-3 mt-2'
                    : 'bg-black text-white rounded-lg p-3 mt-2'
                }
              >
                {item.content}
              </p>
            ))}
            {loading && <p className="mt-2">Thinking...</p>}
            {error && (
              <p role="alert" className="text-red-600 mt-2">
                {error}
              </p>
            )}
          </div>

          {/* Input + Send Button */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-gray-700 bg-black p-3"
          >
            <input
              type="text"
              disabled={loading}
              maxLength={4000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message..."
              className="min-w-0 flex-1 rounded-full border border-gray-600 bg-black px-4 py-3 text-white placeholder-gray-400 outline-none focus:border-white"
            />

            <button
              type="submit"
              disabled={loading}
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
