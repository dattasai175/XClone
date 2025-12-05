import { useState } from 'react'
import { Send, Sparkles } from 'lucide-react'
import { mockUsers } from '../data/mockData'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export default function Grok() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I\'m Grok, your AI assistant. How can I help you today?',
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const currentUser = mockUsers[0]

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'That\'s an interesting question! Let me think about that...',
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, aiMessage])
    }, 1000)
  }

  return (
    <div className="flex h-[calc(100vh-53px)] lg:h-screen">
      {/* Sidebar */}
      <div className="hidden lg:block w-[350px] border-r border-x-border-light dark:border-x-border p-4">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-x-blue/10 rounded-full">
            <Sparkles className="w-6 h-6 text-x-blue" />
          </div>
          <div>
            <h2 className="font-bold">Grok</h2>
            <p className="text-sm text-x-text-secondary">AI Assistant</p>
          </div>
        </div>

        <div className="space-y-2">
          <button className="w-full text-left p-3 rounded-xl hover:bg-x-light-bg dark:hover:bg-x-dark-hover transition-colors">
            <div className="font-bold text-sm mb-1">New Chat</div>
            <div className="text-xs text-x-text-secondary">Start a new conversation</div>
          </button>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-x-border-light dark:border-x-border flex items-center gap-3">
          <div className="p-2 bg-x-blue/10 rounded-full lg:hidden">
            <Sparkles className="w-5 h-5 text-x-blue" />
          </div>
          <div>
            <h1 className="font-bold">Grok</h1>
            <p className="text-sm text-x-text-secondary">AI Assistant</p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${
                message.role === 'user' ? 'flex-row-reverse' : ''
              }`}
            >
              {message.role === 'assistant' && (
                <div className="p-2 bg-x-blue/10 rounded-full flex-shrink-0">
                  <Sparkles className="w-5 h-5 text-x-blue" />
                </div>
              )}
              {message.role === 'user' && (
                <img
                  src={currentUser.avatar}
                  alt={currentUser.displayName}
                  className="w-10 h-10 rounded-full flex-shrink-0"
                />
              )}
              <div
                className={`max-w-[70%] rounded-2xl p-4 ${
                  message.role === 'user'
                    ? 'bg-x-blue text-white rounded-tr-none'
                    : 'bg-x-light-bg dark:bg-x-dark-hover rounded-tl-none'
                }`}
              >
                {message.content}
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-x-border-light dark:border-x-border">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Grok anything..."
              className="flex-1 bg-x-light-bg dark:bg-x-dark-hover rounded-full px-4 py-3 outline-none focus:ring-2 focus:ring-x-blue"
              onKeyPress={(e) => {
                if (e.key === 'Enter' && input.trim()) {
                  handleSend()
                }
              }}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="p-3 bg-x-blue hover:bg-x-blue-hover text-white rounded-full disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

