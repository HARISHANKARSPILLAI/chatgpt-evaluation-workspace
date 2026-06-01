'use client'

import { FIT_FOR_PURPOSE } from '../data'
import clsx from 'clsx'

const STYLES = {
  strong:  { card: 'bg-green-light/50 border-green-mid',  badge: 'bg-green-mid text-green-dark',   dot: 'bg-green-DEFAULT'   },
  moderate:{ card: 'bg-amber-light/60 border-amber-light',badge: 'bg-amber-light text-amber-dark',  dot: 'bg-amber-DEFAULT'   },
  limited: { card: 'bg-red-light/50 border-red-light',   badge: 'bg-red-light text-red-dark',     dot: 'bg-red-DEFAULT'     },
}

export default function TabFitForPurpose() {
  return (
    <div>
      <p className="text-[10px] font-medium tracking-widest text-gray-400 uppercase mb-3">
        How well this output fits your goal
      </p>
      <div className="space-y-2.5">
        {FIT_FOR_PURPOSE.map((item) => {
          const s = STYLES[item.level]
          const suitableLabel =
            item.level === 'limited' ? 'Not optimized for'
            : item.level === 'moderate' ? 'May require adaptation for'
            : 'Suitable for'
          return (
            <div key={item.level} className={clsx('rounded-xl border p-3.5', s.card)}>
              <div className="flex items-center gap-2 mb-2.5">
                <div className={clsx('w-2 h-2 rounded-full flex-shrink-0', s.dot)} />
                <span className={clsx('text-[10px] font-medium px-2 py-0.5 rounded-full', s.badge)}>
                  {item.label}
                </span>
              </div>
              <p className="text-[10px] font-medium text-gray-500 uppercase tracking-wide mb-1.5">
                {suitableLabel}
              </p>
              <ul className="space-y-0.5 mb-2.5">
                {item.suitable.map((point) => (
                  <li key={point} className="flex items-start gap-1.5 text-[12px] text-gray-700">
                    <span className="text-gray-400 mt-px flex-shrink-0">·</span>
                    {point}
                  </li>
                ))}
              </ul>
              <p className="text-[11.5px] text-gray-500 leading-relaxed border-t border-black/5 pt-2.5 mt-1">
                {item.explanation}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
