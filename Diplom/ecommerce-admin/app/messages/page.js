'use client'

import Layout from "@/components/Layout"
import Breadcrumbs from "@/components/Breadcrumbs"
import LoadingSpinner from "@/components/LoadingSpinner"
import EmptyState from "@/components/EmptyState"
import { useState, useEffect } from "react"
import axios from "axios"

export default function Messages() {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [selectedMessage, setSelectedMessage] = useState(null)
  const [replyText, setReplyText] = useState('')
  const [replying, setReplying] = useState(false)

  useEffect(() => {
    loadMessages()
  }, [filter])

  function loadMessages() {
    setLoading(true)
    const url = filter === 'all' ? '/api/messages' : `/api/messages?status=${filter}`
    axios.get(url).then(response => {
      setMessages(response.data || [])
    }).catch(error => {
      console.error('Error fetching messages:', error)
    }).finally(() => {
      setLoading(false)
    })
  }

  async function handleStatusChange(messageId, newStatus) {
    try {
      await axios.put('/api/messages', { _id: messageId, status: newStatus })
      loadMessages()
    } catch (error) {
      console.error('Error updating status:', error)
      alert('Error updating status')
    }
  }

  async function handleReply() {
    if (!selectedMessage || !replyText.trim()) return

    setReplying(true)
    try {
      await axios.put('/api/messages', {
        _id: selectedMessage._id,
        adminReply: replyText,
        repliedBy: 'Admin'
      })
      setReplyText('')
      setSelectedMessage(null)
      loadMessages()
    } catch (error) {
      console.error('Error sending reply:', error)
      alert('Error sending reply')
    } finally {
      setReplying(false)
    }
  }

  async function handleDelete(id) {
    if (!confirm('Are you sure you want to delete this message?')) return

    try {
      await axios.delete('/api/messages?id=' + id)
      loadMessages()
    } catch (error) {
      console.error('Error deleting message:', error)
      alert('Error deleting message')
    }
  }

  const getStatusBadge = (status) => {
    const styles = {
      new: 'bg-blue-100 text-blue-800',
      read: 'bg-yellow-100 text-yellow-800',
      replied: 'bg-green-100 text-green-800'
    }
    return styles[status] || 'bg-gray-100 text-gray-800'
  }

  const unreadCount = messages.filter(m => m.status === 'new').length

  return (
    <Layout>
      <Breadcrumbs />
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1>Messages</h1>
          {unreadCount > 0 && (
            <p className="text-sm text-gray-600 mt-1">
              {unreadCount} unread message{unreadCount !== 1 ? 's' : ''}
            </p>
          )}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'all' 
                ? 'bg-gray-600 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('new')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'new' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            New
          </button>
          <button
            onClick={() => setFilter('read')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'read' 
                ? 'bg-yellow-600 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Read
          </button>
          <button
            onClick={() => setFilter('replied')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'replied' 
                ? 'bg-green-600 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Replied
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16">
          <LoadingSpinner text="Loading messages..." />
        </div>
      ) : messages.length === 0 ? (
        <EmptyState
          title="No messages"
          description="No messages found with the selected filter."
        />
      ) : (
        <div className="space-y-4">
          {messages.map(message => (
            <div
              key={message._id}
              className={`bg-white rounded-lg shadow-sm border p-6 ${
                message.status === 'new' ? 'border-blue-300 bg-blue-50' : 'border-gray-200'
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-gray-900">
                      {message.userName || message.userEmail}
                    </h3>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusBadge(message.status)}`}>
                      {message.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{message.userEmail}</p>
                  <p className="text-gray-800 whitespace-pre-wrap">{message.message}</p>
                  <p className="text-xs text-gray-500 mt-2">
                    {new Date(message.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className="flex gap-2 ml-4">
                  {message.status === 'new' && (
                    <button
                      onClick={() => handleStatusChange(message._id, 'read')}
                      className="px-3 py-1 bg-yellow-500 text-white text-xs rounded hover:bg-yellow-600"
                    >
                      Mark Read
                    </button>
                  )}
                  <button
                    onClick={() => setSelectedMessage(message)}
                    className="px-3 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600"
                  >
                    Reply
                  </button>
                  <button
                    onClick={() => handleDelete(message._id)}
                    className="px-3 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>

              {message.adminReply && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="bg-gray-50 rounded p-3">
                    <p className="text-sm font-medium text-gray-700 mb-1">Admin Reply:</p>
                    <p className="text-gray-800 whitespace-pre-wrap">{message.adminReply}</p>
                    {message.repliedAt && (
                      <p className="text-xs text-gray-500 mt-2">
                        Replied on {new Date(message.repliedAt).toLocaleString()}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {selectedMessage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full p-6">
            <h2 className="text-xl font-bold mb-4">Reply to {selectedMessage.userName || selectedMessage.userEmail}</h2>
            <div className="mb-4 p-3 bg-gray-50 rounded">
              <p className="text-sm text-gray-600 mb-1">Original message:</p>
              <p className="text-gray-800">{selectedMessage.message}</p>
            </div>
            <textarea
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Type your reply here..."
              className="w-full h-32 p-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="flex gap-3 mt-4">
              <button
                onClick={handleReply}
                disabled={replying || !replyText.trim()}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {replying ? 'Sending...' : 'Send Reply'}
              </button>
              <button
                onClick={() => {
                  setSelectedMessage(null)
                  setReplyText('')
                }}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  )
}

