'use client'

import { ASSUMPTIONS } from '../data'

export default function TabAssumptions() {
  return (
    <div>
      <p className="text-[10px] font-medium tracking-widest text-gray-400 uppercase mb-3">
        Assumptions made during generation
      </p>
      <div className="space-y-2">
        {ASSUMPTIONS.map((item, i) => (
          <div
            key={i}
            className="flex gap-3 items-start p-3 border border-gray-100 rounded-xl hover:border-gray-200 transition-colors"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-accent-DEFAULT flex-shrink-0 mt-[5px]" />
            <div>
              <p className="text-[12.5px] font-medium text-gray-800 leading-snug">{item.title}</p>
              <p className="text-[11.5px] text-gray-500 mt-1 leading-relaxed">{item.note}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
