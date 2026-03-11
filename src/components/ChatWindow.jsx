import React, { useState } from 'react';
import { Send, Scroll, Paperclip, MoreVertical, Copy, PanelLeft } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'framer-motion';

export function ChatWindow({ conversation, onSendMessage, isTyping, isSidebarOpen, onToggleSidebar }) {
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    onSendMessage(input);
    setInput('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-bg-main relative">
      {/* Header */}
      <header className="h-16 flex items-center justify-between px-6 border-b border-white/5 glass sticky top-0 z-10">
        <div className="flex items-center gap-4">
          {!isSidebarOpen && (
            <button 
              onClick={onToggleSidebar}
              className="p-2 hover:bg-white/5 rounded-lg text-text-dim hover:text-white transition-colors"
            >
              <PanelLeft size={20} />
            </button>
          )}
          <div className="flex flex-col">
            <h2 className="text-sm font-semibold">{conversation.title}</h2>
            <span className="text-xs text-text-dim">Gemini 1.5 Flash</span>
          </div>
        </div>
        <button className="p-2 hover:bg-white/5 rounded-lg text-text-dim">
          <MoreVertical size={18} />
        </button>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8 custom-scrollbar">
        {conversation.messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center max-w-md mx-auto space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-brand-primary/10 flex items-center justify-center">
              <Scroll className="text-brand-primary" size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold font-display">How can I help you today?</h3>
              <p className="text-text-dim mt-2">I can help with coding, writing, debugging, or just answering your questions.</p>
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto w-full space-y-8 pb-32">
            <AnimatePresence>
              {conversation.messages.map((msg, i) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={i}
                  className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : ''}`}
                >
                  <div className={`max-w-[85%] rounded-2xl p-4 ${
                    msg.role === 'user' 
                      ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/20' 
                      : 'bg-bg-surface border border-white/5'
                  }`}>
                    <div className={`prose prose-invert prose-sm max-w-none ${msg.role === 'user' ? 'text-white' : ''}`}>
                      <ReactMarkdown>
                        {msg.content}
                      </ReactMarkdown>
                    </div>
                    {msg.role === 'assistant' && (
                      <div className="mt-4 pt-4 border-t border-white/5 flex justify-end">
                        <button 
                          onClick={() => navigator.clipboard.writeText(msg.content)}
                          className="flex items-center gap-2 text-xs text-text-dim hover:text-white transition-colors"
                        >
                          <Copy size={14} />
                          <span>Copy</span>
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex gap-4"
                >
                  <div className="bg-bg-surface border border-white/5 rounded-2xl p-4 flex gap-1">
                    <span className="w-1.5 h-1.5 bg-brand-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-1.5 h-1.5 bg-brand-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-1.5 h-1.5 bg-brand-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 pointer-events-none">
        <div className="max-w-3xl mx-auto w-full glass rounded-3xl p-2 pointer-events-auto shadow-2xl">
          <div className="flex flex-col">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Message AI Assistant..."
              className="bg-transparent border-none focus:ring-0 text-sm p-4 w-full min-h-[50px] max-h-[200px] resize-none scroll-m-0 text-white outline-none"
              rows={1}
            />
            <div className="flex items-center justify-between px-2 pb-2">
              <div className="flex items-center gap-1">
                <button className="p-2 hover:bg-white/5 rounded-xl text-text-dim transition-colors group">
                  <Paperclip size={20} className="group-hover:text-white" />
                </button>
              </div>
              <button 
                onClick={handleSend}
                disabled={!input.trim()}
                className={`p-2 rounded-xl transition-all flex items-center justify-center ${
                  input.trim() ? 'bg-brand-primary text-white scale-100 cursor-pointer' : 'bg-white/5 text-text-dim scale-95 opacity-50 cursor-not-allowed'
                }`}
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
