import React, { useCallback, useEffect, useRef, useState } from 'react'
import api from '../api'
import { useAuth } from '../contexts/AuthContext'
import UserList from '../components/UserList'
import MessageList from '../components/MessageList'
import { createPeerConnection, sendDataChannelMessage } from '../webrtc/webrtc'

export default function Chat() {
  const { user, logout } = useAuth()
  const [users, setUsers] = useState([])
  const [selected, setSelected] = useState(null)
  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')
  const pcRef = useRef(null)
  const dataChannelRef = useRef(null)
  const pollingRef = useRef(null)

  // Fetch users/conversations
  const fetchConversations = useCallback(async () => {
    try {
      const res = await api.get('/conversations')
      setUsers(res.data)
    } catch (err) { console.error(err) }
  }, [])

  useEffect(() => {
    fetchConversations()
    api.post('/users/online', { online: true }).catch(() => { })

    pollingRef.current = setInterval(() => {
      fetchConversations()
      if (selected) fetchMessages(selected.id)
    }, 3000)

    const onUnload = () => { navigator.sendBeacon('/api/users/online', JSON.stringify({ online: false })) }
    window.addEventListener('beforeunload', onUnload)

    return () => {
      clearInterval(pollingRef.current)
      window.removeEventListener('beforeunload', onUnload)
      api.post('/users/online', { online: false }).catch(() => { })
    }
  }, [fetchConversations, selected])

  const searchUsers = async (q) => {
    try {
      const res = await api.get('/users/search', { params: { q } })
      setUsers(res.data)
    } catch (err) { console.error(err) }
  }

  const fetchMessages = async (userId) => {
    try {
      const res = await api.get(`/messages/${userId}`)
      setMessages(res.data)
    } catch (err) { console.error(err) }
  }

  const initConnection = async (targetUserId) => {
    const { pc, dc, sendOffer } = await createPeerConnection({
      onDataMessage: (msg) => setMessages(prev => [...prev, msg]),
      onIceCandidate: async (candidate) => {
        try {
          await api.post('/signaling/candidate', { to: targetUserId, candidate })
        } catch (e) { console.error(e) }
      }
    })
    pcRef.current = pc
    dataChannelRef.current = dc
    await sendOffer({ to: targetUserId })
  }

  const onSelectUser = async (u) => {
    setSelected(u)
    fetchMessages(u.id)
    try { await initConnection(u.id) } catch (e) { console.warn('P2P init failed', e) }
  }

  const send = async () => {
    if (!selected || !text.trim()) return
    const payload = { message: text, receiver_id: selected.id }

    if (dataChannelRef.current && dataChannelRef.current.readyState === 'open') {
      sendDataChannelMessage(dataChannelRef.current, payload.message)
      setMessages(prev => [...prev, {
        id: Date.now(),
        message: text,
        sender_id: user.id,
        receiver_id: selected.id,
        created_at: new Date().toISOString()
      }])
      setText('')
      return
    }

    try {
      await api.post('/messages/send', payload)
      setText('')
      fetchMessages(selected.id)
    } catch (err) {
      console.error(err)
      alert('Failed to send message')
    }
  }

  return (
    <div className="flex h-screen bg-[#b7cae3]">
      {/* Sidebar */}
      <div className="w-[280px] bg-white border-r flex flex-col">
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center space-x-2">
            {/* Default logo */}
            <img
              src="/logo192.png"
              alt="logo"
              className="object-contain w-6 h-6"
              onError={(e) => e.target.src = 'https://cdn-icons-png.flaticon.com/512/5968/5968940.png'}
            />
            <span className="text-lg font-semibold">chat</span>
          </div>
          <button
            onClick={logout}
            className="text-sm text-red-500 hover:text-red-600"
          >
            Logout
          </button>
        </div>

        <UserList users={users} onSelect={onSelectUser} activeId={selected?.id} onSearch={searchUsers} />
      </div>

      {/* Main Chat */}
      <div className="relative flex flex-col flex-1 bg-white">
        {!selected ? (
          <div className="flex items-center justify-center flex-1 text-gray-400">
            Select a conversation
          </div>
        ) : (
          <>
            {/* Chat header */}
            <div className="flex items-center justify-between p-3 border-b">
              <div className="flex items-center space-x-2">
                <img
                  src={selected.avatar || '/default-avatar.png'}
                  alt={selected.name}
                  className="object-cover w-8 h-8 rounded-full"
                  onError={(e) => e.target.src = 'https://cdn-icons-png.flaticon.com/512/847/847969.png'}
                />
                <div>
                  <div className="font-medium">{selected.name || selected.email}</div>
                  <div className="text-xs text-gray-500">
                    {selected.online ? 'Online' : 'Offline'}
                  </div>
                </div>
              </div>
            </div>

            {/* Messages */}
            <MessageList messages={messages} currentUser={user} />

            {/* Message input */}
            <div className="flex items-center p-3 border-t">
              <input
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="Message"
                className="flex-1 px-4 py-2 border rounded-full outline-none"
              />
              <button
                onClick={send}
                className="px-4 py-2 ml-2 text-white rounded-full bg-sky-500 hover:bg-sky-600"
              >
                ➤
              </button>
            </div>
          </>
        )}
      </div>

      {/* Right Panel */}
      {selected && (
        <div className="w-[260px] bg-white border-l p-4 flex flex-col items-center">
          <img
            src={selected.avatar || '/default-avatar.png'}
            alt={selected.name}
            className="object-cover w-24 h-24 mb-3 rounded-full"
            onError={(e) => e.target.src = 'https://cdn-icons-png.flaticon.com/512/847/847969.png'}
          />
          <div className="text-lg font-medium">{selected.name}</div>
          <div className="mt-1 text-sm text-gray-500">{selected.mobile || '+0000000000'}</div>
          <div className="text-sm text-gray-500">{selected.email}</div>
        </div>
      )}
    </div>
  )
}
