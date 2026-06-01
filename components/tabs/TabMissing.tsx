'use client'

import { Briefcase, Users, GitBranch, Trophy } from 'lucide-react'
import { MISSING_CONTEXT } from '../data'

const ICONS = { briefcase: Briefcase, users: Users, 'git-branch': GitBranch, trophy: Trophy }

export default function TabMissing() {
  return (
    <div>
      <p className="text-[10px] font-medium tracking-widest text-gray-400 uppercase mb-3">
        Context that could strengthen this response
      </p>
      <div className="space-y-2">
        {MISSING_CONTEXT.map((item, i) => {
          const Icon = ICONS[item.icon as keyof typeof ICONS] || Briefcase
          return (
            <div key={i} className="flex gap-3 items-start p-3 border border-gray-100 rounded-xl hover:border-gray-200 transition-colors">
              <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                <Icon size={13} className="text-gray-400" />
              </div>
              <div>
                <p className="text-[12.5px] font-medium text-gray-800 leading-snug">{item.title}</p>
                <p className="text-[11.5px] text-gray-500 mt-1 leading-relaxed">{item.hint}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
