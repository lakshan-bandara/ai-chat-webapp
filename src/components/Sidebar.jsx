import React from 'react';
import { PanelLeft, Plus, MessageSquare, Settings, LogOut } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function Sidebar({ conversations, activeId, onSelect, onNewChat, isOpen, onToggle }) {
  return (
    <aside className={cn(
      "h-full bg-bg-sidebar flex flex-col border-r border-white/5 transition-all duration-300 overflow-hidden",
      isOpen ? "w-72" : "w-0 border-none"
    )}>
      <div className="p-4 flex items-center justify-between min-w-[288px]">
        <h1 className="text-xl font-bold gradient-text">AI Assistant</h1>
        <button 
          onClick={onToggle}
          className="p-2 hover:bg-white/5 rounded-lg text-text-dim hover:text-white transition-colors"
        >
          <PanelLeft size={20} />
        </button>
      </div>

      <div className="px-4 mb-4 min-w-[288px]">
        <button 
          onClick={onNewChat}
          className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all group"
        >
          <Plus size={18} className="text-brand-primary group-hover:scale-110 transition-transform" />
          <span className="font-medium text-sm">New Chat</span>
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-2 space-y-1 custom-scrollbar">
        {conversations.map((chat) => (
          <button
            key={chat.id}
            onClick={() => onSelect(chat.id)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all text-left group",
              activeId === chat.id 
                ? "bg-brand-primary/10 text-brand-primary" 
                : "text-text-dim hover:bg-white/5 hover:text-white"
            )}
          >
            <MessageSquare size={18} />
            <span className="truncate text-sm font-medium">{chat.title}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}
