'use client'

import { ChevronDown, PanelLeft } from 'lucide-react'

export default function TopBar() {
  return (
    <header className="flex items-center gap-3 px-4 py-3 border-b border-gray-100 bg-white flex-shrink-0">
      <div className="w-7 h-7 rounded-full bg-gray-900 flex items-center justify-center flex-shrink-0">
        <svg viewBox="0 0 41 41" width="15" height="15" fill="white">
          <path d="M37.532 16.87a9.963 9.963 0 0 0-.856-8.184 10.078 10.078 0 0 0-10.855-4.835 9.964 9.964 0 0 0-6.205-3.498 10.079 10.079 0 0 0-11.783 4.908 9.964 9.964 0 0 0-6.6 4.487 10.078 10.078 0 0 0 1.24 11.817 9.965 9.965 0 0 0 .856 8.185 10.079 10.079 0 0 0 10.855 4.835 9.965 9.965 0 0 0 6.205 3.498 10.079 10.079 0 0 0 11.783-4.908 9.965 9.965 0 0 0 6.6-4.487 10.079 10.079 0 0 0-1.24-11.817zm-17.208 23.596a7.473 7.473 0 0 1-4.811-1.73l.237-.134 7.986-4.611a1.297 1.297 0 0 0 .655-1.134V19.054l3.366 1.944a.12.12 0 0 1 .066.092v9.299a7.505 7.505 0 0 1-7.499 7.077zM6.392 33.006a7.471 7.471 0 0 1-.894-5.023l.237.141 7.986 4.611a1.297 1.297 0 0 0 1.308 0l9.746-5.62v3.888a.12.12 0 0 1-.048.103l-8.051 4.649a7.504 7.504 0 0 1-10.284-2.749zM4.297 13.62A7.469 7.469 0 0 1 8.2 10.333c0 .068-.004.19-.004.274v9.201a1.297 1.297 0 0 0 .654 1.132l9.746 5.62-3.366 1.944a.12.12 0 0 1-.114.012L7.044 23.86a7.504 7.504 0 0 1-2.747-10.24zm27.658 6.437l-9.748-5.62 3.367-1.943a.121.121 0 0 1 .114-.012l8.048 4.648a7.498 7.498 0 0 1-1.158 13.528v-9.476a1.297 1.297 0 0 0-.623-1.125zm3.35-5.043l-.236-.141-7.987-4.611a1.297 1.297 0 0 0-1.308 0l-9.746 5.62v-3.888a.12.12 0 0 1 .048-.103l8.051-4.645a7.497 7.497 0 0 1 11.178 7.768zm-21.063 6.929l-3.367-1.944a.12.12 0 0 1-.065-.092v-9.299a7.497 7.497 0 0 1 12.293-5.756l-.236.134-7.986 4.611a1.297 1.297 0 0 0-.654 1.132l-.012 11.215zm1.829-3.943l4.33-2.501 4.332 2.497v4.998l-4.331 2.501-4.331-2.497z" />
        </svg>
      </div>

      <span className="text-sm font-medium text-gray-900">ChatGPT</span>

      <button className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 transition-colors ml-1">
        <span>New chat</span>
        <ChevronDown size={14} />
      </button>

      <div className="flex-1" />

      <div className="flex items-center gap-2">
        <span className="text-xs font-mono text-gray-400 border border-gray-200 rounded-full px-2.5 py-1">
          GPT-4o
        </span>
        <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors text-gray-500">
          <PanelLeft size={16} />
        </button>
        <div className="w-7 h-7 rounded-full bg-accent-DEFAULT flex items-center justify-center text-xs font-medium text-white">
          JS
        </div>
      </div>
    </header>
  )
}
