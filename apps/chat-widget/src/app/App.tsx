import React from 'react';
import { ChatWidgetProvider } from './context/ChatWidgetProvider';
import { ChatWidget } from './components/chat-widget/ChatWidget';

export function App() {
  return (
    <ChatWidgetProvider>
      <div className="min-h-screen bg-slate-100 flex items-end justify-end p-4">
        <ChatWidget />
      </div>
    </ChatWidgetProvider>
  );
}
