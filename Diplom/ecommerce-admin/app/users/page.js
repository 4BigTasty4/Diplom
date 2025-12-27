'use client'

import Layout from "@/components/Layout"
import Breadcrumbs from "@/components/Breadcrumbs"
import LoadingSpinner from "@/components/LoadingSpinner"
import EmptyState from "@/components/EmptyState"
import { useState, useEffect } from "react"
import axios from "axios"

export default function UsersPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadUsers()
  }, [])

  function loadUsers() {
    setLoading(true)
    axios.get('/api/users').then(response => {
      setUsers(response.data || [])
    }).catch(error => {
      console.error('Error fetching users:', error)
      if (error.response?.status === 403) {
        alert('You are not authorized to view users')
      }
    }).finally(() => {
      setLoading(false)
    })
  }

  function getPasswordStatus(user) {
    if (!user.password) {
      return { text: 'OAuth', color: 'text-blue-600', bg: 'bg-blue-50' }
    }
    return { text: 'Set', color: 'text-green-600', bg: 'bg-green-50' }
  }

  function getVerificationStatus(user) {
    if (user.emailVerified) {
      return { text: 'Verified', color: 'text-green-600', bg: 'bg-green-50' }
    }
    return { text: 'Not Verified', color: 'text-red-600', bg: 'bg-red-50' }
  }

  return (
    <Layout>
      <Breadcrumbs />
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h1>Users</h1>
        <div className="text-sm text-gray-600">
          Total: {users.length} {users.length === 1 ? 'user' : 'users'}
        </div>
      </div>
      
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <LoadingSpinner text="Loading users..." />
        </div>
      ) : users.length === 0 ? (
        <EmptyState
          title="No users"
          description="No users have registered yet."
        />
      ) : (
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Name / Nickname
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Password
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Account Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Registered
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {users.map(user => {
                  const passwordStatus = getPasswordStatus(user)
                  const verificationStatus = getVerificationStatus(user)
                  
                  return (
                    <tr key={user._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {user.name || '—'}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{user.email}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${passwordStatus.color} ${passwordStatus.bg}`}>
                          {passwordStatus.text}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${verificationStatus.color} ${verificationStatus.bg}`}>
                          {verificationStatus.text}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {user.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        }) : '—'}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </Layout>
  )
}

