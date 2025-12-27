'use client'

import Layout from "@/components/Layout"
import Breadcrumbs from "@/components/Breadcrumbs"
import LoadingSpinner from "@/components/LoadingSpinner"
import EmptyState from "@/components/EmptyState"
import { useState, useEffect, useRef } from "react"
import axios from "axios"

export default function ChatSupport() {
  const [chats, setChats] = useState([])
  const [selectedChat, setSelectedChat] = useState(null)
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [message, setMessage] = useState('')
  const messagesEndRef = useRef(null)
  const pollingIntervalRef = useRef(null)

  useEffect(() => {
    loadChats()
    return () => {
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (selectedChat) {
      startPolling()
      scrollToBottom()
    } else {
      stopPolling()
    }
    return () => stopPolling()
  }, [selectedChat])

  useEffect(() => {
    if (selectedChat) {
      scrollToBottom()
    }
  }, [selectedChat?.messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  function loadChats() {
    setLoading(true)
    axios.get('/api/chat?status=active').then(response => {
      setChats(response.data || [])
      if (selectedChat) {
        const updated = response.data.find(c => c._id === selectedChat._id)
        if (updated) setSelectedChat(updated)
      }
    }).catch(error => {
      console.error('Error fetching chats:', error)
    }).finally(() => {
      setLoading(false)
    })
  }

  function loadChat(chatId) {
    axios.get(`/api/chat?chatId=${chatId}`).then(response => {
      setSelectedChat(response.data)
      markAsRead(chatId)
    }).catch(error => {
      console.error('Error fetching chat:', error)
    })
  }

  function markAsRead(chatId) {
    axios.put('/api/chat', { chatId, markRead: true }).catch(console.error)
  }

  function startPolling() {
    stopPolling()
    pollingIntervalRef.current = setInterval(() => {
      if (selectedChat) {
        loadChat(selectedChat._id)
        loadChats()
      }
    }, 2000)
  }

  function stopPolling() {
    if (pollingIntervalRef.current) {
      clearInterval(pollingIntervalRef.current)
      pollingIntervalRef.current = null
    }
  }

  async function handleSend(e) {
    e.preventDefault()
    if (!message.trim() || sending || !selectedChat) return

    setSending(true)
    try {
      await axios.post('/api/chat', {
        chatId: selectedChat._id,
        message: message.trim(),
        adminEmail: 'admin'
      })
      setMessage('')
      await loadChat(selectedChat._id)
      loadChats()
    } catch (error) {
      console.error('Error sending message:', error)
      alert('Error sending message')
    } finally {
      setSending(false)
    }
  }

  async function handleCloseChat(chatId) {
    try {
      await axios.put('/api/chat', { chatId, status: 'closed' })
      if (selectedChat?._id === chatId) {
        setSelectedChat(null)
      }
      loadChats()
    } catch (error) {
      console.error('Error closing chat:', error)
    }
  }

  const unreadCounts = chats.reduce((acc, chat) => {
    const unread = chat.messages?.filter(m => m.sender === 'user' && !m.read).length || 0
    if (unread > 0) acc[chat._id] = unread
    return acc
  }, {})

  return (
    <Layout>
      <Breadcrumbs />
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h1>Support Chat</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
        <div className="lg:col-span-1 bg-white rounded-xl shadow-soft border border-gray-200 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
            <h2 className="font-semibold text-gray-900">Active Chats</h2>
            <p className="text-sm text-gray-600">{chats.length} active conversation{chats.length !== 1 ? 's' : ''}</p>
          </div>
          <div className="flex-1 overflow-y-auto">
            {loading ? (
              <div className="flex items-center justify-center py-16">
                <LoadingSpinner text="Loading chats..." />
              </div>
            ) : chats.length === 0 ? (
              <EmptyState
                title="No active chats"
                description="No active support conversations."
              />
            ) : (
              <div className="divide-y divide-gray-200">
                {chats.map(chat => (
                  <button
                    key={chat._id}
                    onClick={() => loadChat(chat._id)}
                    className={`w-full p-4 text-left hover:bg-gray-50 transition-all duration-200 ${
                      selectedChat?._id === chat._id 
                        ? 'bg-gradient-to-r from-gray-100 to-white border-l-4 border-gray-600 shadow-sm' 
                        : ''
                    }`}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <div className="font-medium text-gray-900">
                        {chat.userName || chat.userEmail}
                      </div>
                      {unreadCounts[chat._id] > 0 && (
                        <span className="bg-gray-600 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center font-semibold shadow-sm">
                          {unreadCounts[chat._id]}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 truncate">
                      {chat.messages?.[chat.messages.length - 1]?.message || 'No messages'}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {chat.lastMessageAt 
                        ? new Date(chat.lastMessageAt).toLocaleString()
                        : new Date(chat.createdAt).toLocaleString()
                      }
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-xl shadow-soft border border-gray-200 overflow-hidden flex flex-col">
          {selectedChat ? (
            <>
              <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-gray-600 to-gray-700 text-white flex justify-between items-center">
                <div>
                  <h2 className="font-semibold text-white">
                    {selectedChat.userName || selectedChat.userEmail}
                  </h2>
                  <p className="text-sm text-gray-200">{selectedChat.userEmail}</p>
                </div>
                <button
                  onClick={() => handleCloseChat(selectedChat._id)}
                  className="px-4 py-2 bg-white text-gray-700 text-sm rounded-lg hover:bg-gray-100 transition-all duration-200 font-medium shadow-sm"
                >
                  Close Chat
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 bg-white space-y-4" style={{ maxHeight: 'calc(100vh - 350px)' }}>
                {selectedChat.messages?.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${msg.sender === 'admin' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[70%] rounded-xl px-4 py-2 shadow-sm ${
                        msg.sender === 'admin'
                          ? 'bg-gradient-to-r from-gray-600 to-gray-700 text-white'
                          : 'bg-gray-100 text-gray-900 border border-gray-200'
                      }`}
                    >
                      <div className="text-sm">{msg.message}</div>
                      <div className={`text-xs mt-1 ${msg.sender === 'admin' ? 'text-gray-200' : 'text-gray-500'}`}>
                        {new Date(msg.createdAt).toLocaleString()}
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
              <form onSubmit={handleSend} className="p-4 border-t border-gray-200 bg-white">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-gray-600 transition-all duration-200 bg-gray-50 focus:bg-white"
                    disabled={sending}
                  />
                  <button
                    type="submit"
                    disabled={sending || !message.trim()}
                    className="px-6 py-2 bg-gradient-to-r from-gray-600 to-gray-700 text-white rounded-lg hover:from-gray-700 hover:to-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium shadow-sm hover:shadow-md"
                  >
                    {sending ? 'Sending...' : 'Send'}
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <p className="text-gray-500 text-lg">Select a chat to start conversation</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  )
}

