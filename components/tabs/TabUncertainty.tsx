'use client'

import { UNCERTAINTY_ITEMS } from '../data'

const LEVEL_STYLES = {
  strong: {
    dot: 'bg-green-DEFAULT',
    label: 'text-green-dark',
  },
  context: {
    dot: 'bg-amber-DEFAULT',
    label: 'text-amber-dark',
  },
  verify: {
    dot: 'bg-red-DEFAULT',
    label: 'text-red-dark',
  },
}

export default function TabUncertainty() {
  return (
    <div>
      <p className="text-[10px] font-medium tracking-widest text-gray-400 uppercase mb-3">
        Where confidence is well-placed vs. where it isn&apos;t
      </p>
      <div className="space-y-2">
        {UNCERTAINTY_ITEMS.map((item, i) => {
          const styles = LEVEL_STYLES[item.level]
          return (
            <div key={i} className="p-3.5 border border-gray-100 rounded-xl hover:border-gray-200 transition-colors">
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${styles.dot}`} />
                <span className={`text-[10px] font-medium tracking-wide uppercase ${styles.label}`}>
                  {item.label}
                </span>
              </div>
              <p className="text-[12px] text-gray-500 leading-relaxed">{item.description}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
