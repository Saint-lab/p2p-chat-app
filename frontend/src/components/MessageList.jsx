import React, { useEffect, useRef } from 'react'

export default function MessageList({ messages = [], currentUser = {} }) {
  const ref = useRef()
  useEffect(()=> {
    if(ref.current) ref.current.scrollTop = ref.current.scrollHeight
  }, [messages])
  return (
    <div ref={ref} className="flex flex-col flex-1 gap-3 p-4 overflow-auto">
      {messages.map(m => (
        <div key={m.id} className={`flex ${m.sender_id === currentUser.id ? 'justify-end' : 'justify-start'}`}>
          <div className={m.sender_id === currentUser.id ? 'msg-out' : 'msg-in'}>
            <div className="text-sm">{m.message}</div>
            <div className="mt-1 text-xs text-gray-400">{new Date(m.created_at).toLocaleTimeString()}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
