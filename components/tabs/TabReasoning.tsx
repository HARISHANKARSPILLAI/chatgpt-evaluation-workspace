'use client'

import { Cpu, Scan, GraduationCap, AlignLeft } from 'lucide-react'
import { REASONING_ITEMS } from '../data'

const ICONS = { cpu: Cpu, scan: Scan, 'graduation-cap': GraduationCap, 'align-left': AlignLeft }

export default function TabReasoning() {
  return (
    <div>
      <p className="text-[10px] font-medium tracking-widest text-gray-400 uppercase mb-3">
        Why this response was generated
      </p>
      <div className="divide-y divide-gray-100">
        {REASONING_ITEMS.map((item, i) => {
          const Icon = ICONS[item.icon as keyof typeof ICONS] || Cpu
          return (
            <div key={i} className="flex gap-3 py-3.5 items-start">
              <div className="w-7 h-7 rounded-lg bg-accent-light flex items-center justify-center flex-shrink-0 mt-0.5">
                <Icon size={14} className="text-accent-DEFAULT" />
              </div>
              <div>
                <p className="text-[12.5px] font-medium text-gray-800 leading-snug">{item.title}</p>
                <p className="text-[11.5px] text-gray-500 mt-1 leading-relaxed">{item.detail}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
