import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatWindow } from './components/ChatWindow';
import { sendMessageToGemini } from './services/geminiService';

function App() {
  const [conversations, setConversations] = useState(() => {
    const saved = localStorage.getItem('ai-chat-conversations');
    return saved ? JSON.parse(saved) : [
      { id: Date.now(), title: 'New Chat', messages: [] }
    ];
  });
  const [activeConversationId, setActiveConversationId] = useState(conversations[0]?.id);
  const [isTyping, setIsTyping] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    localStorage.setItem('ai-chat-conversations', JSON.stringify(conversations));
  }, [conversations]);

  const activeConversation = conversations.find(c => c.id === activeConversationId) || conversations[0];

  const handleSendMessage = async (text) => {
    if (!text.trim()) return;

    const newMessage = { role: 'user', content: text };
    
    // Update local state immediately
    setConversations(prev => prev.map(chat => {
      if (chat.id === activeConversationId) {
        return {
          ...chat,
          messages: [...chat.messages, newMessage],
          title: chat.messages.length === 0 ? text.substring(0, 30) : chat.title
        };
      }
      return chat;
    }));

    setIsTyping(true);

    // Call API
    const history = activeConversation.messages.map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }]
    }));

    const responseText = await sendMessageToGemini(text, history);

    setConversations(prev => prev.map(chat => {
      if (chat.id === activeConversationId) {
        return {
          ...chat,
          messages: [...chat.messages, { role: 'assistant', content: responseText }]
        };
      }
      return chat;
    }));

    setIsTyping(false);
  };

  const createNewChat = () => {
    const newChat = { id: Date.now(), title: 'New Chat', messages: [] };
    setConversations([newChat, ...conversations]);
    setActiveConversationId(newChat.id);
  };

  return (
    <div className="flex h-screen w-full bg-bg-main overflow-hidden text-text-main">
      <Sidebar 
        conversations={conversations} 
        activeId={activeConversationId}
        onSelect={setActiveConversationId}
        onNewChat={createNewChat}
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />
      <main className="flex-1 flex flex-col relative h-full">
        <ChatWindow 
          conversation={activeConversation} 
          onSendMessage={handleSendMessage}
          isTyping={isTyping}
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        />
      </main>
    </div>
  );
}

export default App;
