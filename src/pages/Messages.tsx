import { useState } from 'react'
import { formatDistanceToNow } from 'date-fns'
import { Search, Send } from 'lucide-react'
import { Link } from 'react-router-dom'
import { mockConversations, mockUsers } from '../data/mockData'

export default function Messages() {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null)
  const [message, setMessage] = useState('')
  const currentUser = mockUsers[0]

  const conversation = selectedConversation
    ? mockConversations.find((c) => c.id === selectedConversation)
    : null

  const otherUser = conversation
    ? conversation.participants.find((p) => p.id !== currentUser.id) || conversation.participants[0]
    : null

  return (
    <div className="flex h-[calc(100vh-53px)] lg:h-screen">
      {/* Conversations List */}
      <div className={`${
        selectedConversation ? 'hidden lg:block' : 'block'
      } w-full lg:w-[350px] border-r border-x-border-light dark:border-x-border flex flex-col`}>
        {/* Header */}
        <div className="p-4 border-b border-x-border-light dark:border-x-border">
          <h1 className="text-xl font-bold mb-4">Messages</h1>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-x-text-secondary" />
            <input
              type="text"
              placeholder="Search Direct Messages"
              className="w-full pl-12 pr-4 py-2 bg-x-light-bg dark:bg-x-dark-hover rounded-full outline-none focus:ring-2 focus:ring-x-blue focus:bg-x-light dark:focus:bg-x-dark border border-transparent focus:border-x-blue text-sm"
            />
          </div>
        </div>

        {/* Conversations */}
        <div className="flex-1 overflow-y-auto">
          {mockConversations.map((conv) => {
            const otherParticipant = conv.participants.find((p) => p.id !== currentUser.id) || conv.participants[0]
            return (
              <button
                key={conv.id}
                onClick={() => setSelectedConversation(conv.id)}
                className={`w-full flex items-center gap-3 p-4 hover:bg-x-light-bg/50 dark:hover:bg-x-dark-hover/50 transition-colors border-b border-x-border-light dark:border-x-border ${
                  selectedConversation === conv.id ? 'bg-x-light-bg dark:bg-x-dark-hover' : ''
                }`}
              >
                <img
                  src={otherParticipant.avatar}
                  alt={otherParticipant.displayName}
                  className="w-12 h-12 rounded-full flex-shrink-0"
                />
                <div className="flex-1 min-w-0 text-left">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-[15px] truncate">
                      {otherParticipant.displayName}
                    </span>
                    {conv.lastMessage && (
                      <time className="text-xs text-x-text-secondary flex-shrink-0 ml-2">
                        {formatDistanceToNow(new Date(conv.lastMessage.createdAt), {
                          addSuffix: true,
                        })}
                      </time>
                    )}
                  </div>
                  {conv.lastMessage && (
                    <div className="text-sm text-x-text-secondary line-clamp-1">
                      {conv.lastMessage.content}
                    </div>
                  )}
                  {conv.unreadCount > 0 && (
                    <div className="mt-1 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 bg-x-blue text-white text-xs font-bold rounded-full">
                      {conv.unreadCount}
                    </div>
                  )}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Chat View */}
      <div className={`${
        selectedConversation ? 'block' : 'hidden lg:block'
      } flex-1 flex flex-col`}>
        {conversation && otherUser ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-x-border-light dark:border-x-border flex items-center gap-3">
              <button
                onClick={() => setSelectedConversation(null)}
                className="lg:hidden p-2 rounded-full hover:bg-x-light-bg dark:hover:bg-x-dark-hover transition-colors"
              >
                ←
              </button>
              <Link to={`/${otherUser.username}`}>
                <img
                  src={otherUser.avatar}
                  alt={otherUser.displayName}
                  className="w-10 h-10 rounded-full"
                />
              </Link>
              <div className="flex-1">
                <Link
                  to={`/${otherUser.username}`}
                  className="font-bold hover:underline"
                >
                  {otherUser.displayName}
                </Link>
                <div className="text-sm text-x-text-secondary">
                  @{otherUser.username}
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {conversation.lastMessage && (
                <div className="flex gap-3">
                  <img
                    src={otherUser.avatar}
                    alt={otherUser.displayName}
                    className="w-10 h-10 rounded-full flex-shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-sm">{otherUser.displayName}</span>
                      <time className="text-xs text-x-text-secondary">
                        {formatDistanceToNow(new Date(conversation.lastMessage.createdAt), {
                          addSuffix: true,
                        })}
                      </time>
                    </div>
                    <div className="bg-x-light-bg dark:bg-x-dark-hover rounded-2xl rounded-tl-none p-3 inline-block max-w-[80%]">
                      {conversation.lastMessage.content}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-x-border-light dark:border-x-border">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Start a new message"
                  className="flex-1 bg-x-light-bg dark:bg-x-dark-hover rounded-full px-4 py-3 outline-none focus:ring-2 focus:ring-x-blue"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && message.trim()) {
                      // Send message
                      setMessage('')
                    }
                  }}
                />
                <button
                  onClick={() => {
                    if (message.trim()) {
                      // Send message
                      setMessage('')
                    }
                  }}
                  disabled={!message.trim()}
                  className="p-3 bg-x-blue hover:bg-x-blue-hover text-white rounded-full disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-xl font-bold mb-2">Select a message</h2>
              <p className="text-x-text-secondary">
                Choose from your existing conversations or start a new one.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

