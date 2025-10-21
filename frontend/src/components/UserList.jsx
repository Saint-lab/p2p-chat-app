import React from 'react'

export default function UserList({ users = [], onSelect, activeId, onSearch }) {
  return (
    <div className="overflow-auto border-r w-72">
      <div className="p-3 border-b">
        <input placeholder="Search by email or mobile" onChange={e => onSearch?.(e.target.value)} className="w-full px-2 py-1 border rounded" />
      </div>
      <ul className="p-2 space-y-2">
        {users.map(u => (
          <li key={u.id} onClick={()=>onSelect(u)} className={"p-2 rounded cursor-pointer flex items-center gap-2 " + (activeId===u.id ? 'bg-sky-100' : '')}>
            <div className={"w-3 h-3 rounded-full " + (u.online ? 'bg-green-500' : 'bg-gray-400') } />
            <div>
              <div className="text-sm font-medium">{u.name || u.email}</div>
              <div className="text-xs text-gray-500">{u.last_message || ''}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
