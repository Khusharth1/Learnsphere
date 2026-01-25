'use client';

import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";

interface ChatScreenProps {
  setActiveScreen: (screen: string) => void;
}

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

export default function ChatScreen({ setActiveScreen }: ChatScreenProps) {
  const [messages, setMessages] = useState<Message[]>([
  {
    id: '1',
    content: "Hi! I'm LearnAI, your CS learning assistant. I can help explain concepts, generate quizzes, provide examples, and give hints. What would you like to learn about?",
    isUser: false,
    timestamp: new Date()
  }]
  );

  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      isUser: true,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputMessage("");
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message: inputMessage })
      });

      const data = await response.json();

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: data.response || "Sorry, I couldn't process that request.",
        isUser: false,
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "Sorry, I'm having trouble connecting right now. Please try again later.",
        isUser: false,
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickAction = (action: string) => {
    let message = "";
    switch (action) {
      case 'quiz':
        message = "Generate a quiz about JavaScript variables and data types";
        break;
      case 'example':
        message = "Show me an example of how to use JavaScript arrays";
        break;
      case 'hint':
        message = "Give me a hint about understanding recursion";
        break;
      case 'explain':
        message = "Explain the difference between let, const, and var in JavaScript";
        break;
    }
    setInputMessage(message);
  };

  return (
    <div data-editor-id="app/components/ChatScreen.tsx:107:5" className="flex flex-col h-full bg-[var(--bg)]">
      {/* Header */}
      <div data-editor-id="app/components/ChatScreen.tsx:109:7" className="bg-[var(--card)] border-b border-[var(--border)] p-4 md:p-6">
        <div data-editor-id="app/components/ChatScreen.tsx:110:9" className="flex items-center space-x-3">
          <button data-editor-id="app/components/ChatScreen.tsx:111:11"
          onClick={() => setActiveScreen('home')}
          className="p-2 hover:bg-[var(--bg)] rounded-full transition-colors md:hidden">

            <Icon icon="mdi:arrow-left" className="text-xl text-[var(--muted)]" />
          </button>
          <div data-editor-id="app/components/ChatScreen.tsx:117:11" className="w-10 h-10 bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] rounded-full flex items-center justify-center">
            <Icon icon="mdi:brain" className="text-white text-lg" />
          </div>
          <div data-editor-id="app/components/ChatScreen.tsx:120:11">
            <h1 data-editor-id="app/components/ChatScreen.tsx:121:13" className="text-xl font-semibold text-[var(--text)]">LearnAI Assistant</h1>
            <p data-editor-id="app/components/ChatScreen.tsx:122:13" className="text-sm text-[var(--muted)]">Ask me anything about CS!</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div data-editor-id="app/components/ChatScreen.tsx:128:7" className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) =>
        <motion.div
          key={message.id}
          className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}>

            <div data-editor-id="app/components/ChatScreen.tsx:137:13" className={`max-w-[80%] md:max-w-[70%] ${message.isUser ? 'order-2' : 'order-1'}`}>
              <div data-editor-id="app/components/ChatScreen.tsx:138:15"
            className={`rounded-2xl px-4 py-3 ${
            message.isUser ?
            'bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] text-white' :
            'bg-[var(--card)] text-[var(--text)] border border-[var(--border)] shadow-sm'}`
            }>

                <p data-editor-id="app/components/ChatScreen.tsx:145:17" className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
              </div>
              <p data-editor-id="app/components/ChatScreen.tsx:147:15" className={`text-xs text-[var(--muted)] mt-1 ${message.isUser ? 'text-right' : 'text-left'}`}>
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
            
            {!message.isUser &&
          <div data-editor-id="app/components/ChatScreen.tsx:153:15" className="w-8 h-8 bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] rounded-full flex items-center justify-center mr-2 order-0 flex-shrink-0 self-end mb-6">
                <Icon icon="mdi:brain" className="text-white text-sm" />
              </div>
          }
          </motion.div>
        )}
        
        {isLoading &&
        <motion.div
          className="flex justify-start"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}>

            <div data-editor-id="app/components/ChatScreen.tsx:166:13" className="w-8 h-8 bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] rounded-full flex items-center justify-center mr-2 flex-shrink-0">
              <Icon icon="mdi:brain" className="text-white text-sm" />
            </div>
            <div data-editor-id="app/components/ChatScreen.tsx:169:13" className="bg-[var(--card)] rounded-2xl px-4 py-3 border border-[var(--border)] shadow-sm">
              <div data-editor-id="app/components/ChatScreen.tsx:170:15" className="flex space-x-1">
                <div data-editor-id="app/components/ChatScreen.tsx:171:17" className="w-2 h-2 bg-[var(--muted)] rounded-full animate-bounce"></div>
                <div data-editor-id="app/components/ChatScreen.tsx:172:17" className="w-2 h-2 bg-[var(--muted)] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div data-editor-id="app/components/ChatScreen.tsx:173:17" className="w-2 h-2 bg-[var(--muted)] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </motion.div>
        }
        <div data-editor-id="app/components/ChatScreen.tsx:178:9" ref={messagesEndRef} />
      </div>

      {/* Quick Actions */}
      <div data-editor-id="app/components/ChatScreen.tsx:182:7" className="px-4 pb-2">
        <div data-editor-id="app/components/ChatScreen.tsx:183:9" className="flex space-x-2 overflow-x-auto">
          {[
          { action: 'quiz', label: 'Generate Quiz', icon: 'mdi:quiz' },
          { action: 'example', label: 'Show Example', icon: 'mdi:code-tags' },
          { action: 'hint', label: 'Get Hint', icon: 'mdi:lightbulb' },
          { action: 'explain', label: 'Explain Concept', icon: 'mdi:book-open' }].
          map((item) =>
          <motion.button
            key={item.action}
            className="flex items-center space-x-2 bg-[var(--card)] border border-[var(--border)] rounded-full px-4 py-2 text-sm font-medium text-[var(--text)] hover:bg-[var(--bg)] transition-colors whitespace-nowrap"
            onClick={() => handleQuickAction(item.action)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}>

              <Icon icon={item.icon} className="text-[var(--primary)]" />
              <span data-editor-id="app/components/ChatScreen.tsx:198:15">{item.label}</span>
            </motion.button>
          )}
        </div>
      </div>

      {/* Input */}
      <div data-editor-id="app/components/ChatScreen.tsx:205:7" className="p-4 bg-[var(--card)] border-t border-[var(--border)]">
        <div data-editor-id="app/components/ChatScreen.tsx:206:9" className="flex space-x-3">
          <div data-editor-id="app/components/ChatScreen.tsx:207:11" className="flex-1 relative">
            <input data-editor-id="app/components/ChatScreen.tsx:208:13"
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask me about CS concepts, request examples..."
            className="w-full px-4 py-3 bg-[var(--bg)] text-[var(--text)] rounded-2xl border border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent resize-none"
            disabled={isLoading} />

          </div>
          <motion.button
            className="w-12 h-12 bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] rounded-full flex items-center justify-center disabled:opacity-50"
            onClick={handleSendMessage}
            disabled={isLoading || !inputMessage.trim()}
            whileHover={{ scale: inputMessage.trim() ? 1.05 : 1 }}
            whileTap={{ scale: inputMessage.trim() ? 0.95 : 1 }}>

            <Icon
              icon={isLoading ? "mdi:loading" : "mdi:send"}
              className={`text-white ${isLoading ? 'animate-spin' : ''}`} />

          </motion.button>
        </div>
      </div>
    </div>);

}