'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ALTERNATIVE_ORIGINAL, ALTERNATIVE_PROJECT } from '../data'

export default function TabAlternatives() {
  const [view, setView] = useState<'original' | 'project'>('original')

  const isOriginal = view === 'original'

  return (
    <div>
      <p className="text-[10px] font-medium tracking-widest text-gray-400 uppercase mb-3">
        Two different lenses on the same goal
      </p>

      {/* Toggle */}
      <div className="flex gap-1 p-1 bg-gray-100 rounded-lg mb-4">
        <button
          onClick={() => setView('original')}
          className={`flex-1 py-1.5 text-[11.5px] font-medium rounded-md transition-all duration-150 ${
            isOriginal
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Original
        </button>
        <button
          onClick={() => setView('project')}
          className={`flex-1 py-1.5 text-[11.5px] font-medium rounded-md transition-all duration-150 ${
            !isOriginal
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Project-led
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -3 }}
          transition={{ duration: 0.16 }}
        >
          <div className="mb-2">
            {isOriginal ? (
              <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-accent-light text-accent-dark">
                Original · Academic focus
              </span>
            ) : (
              <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-green-light text-green-dark">
                Alternative · Project-led
              </span>
            )}
          </div>

          <div className="p-3.5 bg-gray-50 border border-gray-100 rounded-xl">
            <p className="text-[12.5px] text-gray-800 leading-relaxed whitespace-pre-line">
              {isOriginal ? ALTERNATIVE_ORIGINAL : ALTERNATIVE_PROJECT}
            </p>
          </div>

          <p className="text-[11px] text-gray-400 mt-2.5 leading-relaxed">
            {isOriginal
              ? 'Leads with technical foundations and academic credibility. Best for traditional recruitment pipelines.'
              : 'Leads with concrete proof points and personality. More differentiated — but requires your real achievements to be filled in.'}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
