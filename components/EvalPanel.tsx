'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Check, ArrowLeft } from 'lucide-react'
import { AppState } from './EvaluationWorkspace'
import { TABS, CHECKLIST_ITEMS, REVISION_CHANGES } from './data'
import TabReasoning from './tabs/TabReasoning'
import TabAssumptions from './tabs/TabAssumptions'
import TabMissing from './tabs/TabMissing'
import TabFitForPurpose from './tabs/TabFitForPurpose'
import TabAlternatives from './tabs/TabAlternatives'
import TabUncertainty from './tabs/TabUncertainty'

interface Props {
  appState: AppState
  activeTab: number
  setActiveTab: (i: number) => void
  onClose: () => void
  onRevise: () => void
  onAccept: () => void
}

const TAB_COMPONENTS = [
  TabReasoning,
  TabAssumptions,
  TabMissing,
  TabFitForPurpose,
  TabAlternatives,
  TabUncertainty,
]

export default function EvalPanel({
  appState, activeTab, setActiveTab, onClose, onRevise, onAccept,
}: Props) {
  const [checks, setChecks] = useState([false, false, false, false])
  const [revising, setRevising] = useState(false)
  const [visited, setVisited] = useState<Set<number>>(new Set([0]))

  const allChecked = checks.every(Boolean)
  const checkedCount = checks.filter(Boolean).length
  const isRevised = appState === 'revised' || appState === 'accepted'
  const isAccepted = appState === 'accepted'

  const handleSetTab = (i: number) => {
    setActiveTab(i)
    setVisited((prev) => {
  const next = new Set(prev)
  next.add(i)
  return next
})
  }

  const handleRevise = () => {
    setRevising(true)
    setTimeout(() => { setRevising(false); onRevise() }, 900)
  }

  const toggleCheck = (i: number) => {
    if (isAccepted) return
    const next = [...checks]; next[i] = !next[i]; setChecks(next)
  }

  const ActiveTab = TAB_COMPONENTS[activeTab]

  /* ── Evaluation Complete screen ── */
  if (isAccepted) {
    return (
      <div className="h-full flex flex-col bg-white" style={{ minWidth: 320 }}>
        <div className="px-5 pt-5 pb-4 border-b border-gray-100 flex-shrink-0 flex items-start justify-between">
          <div>
            <h2 className="text-[15px] font-medium text-gray-900">Evaluation complete</h2>
            <p className="text-[11px] text-gray-400 tracking-wide mt-0.5">Ready to use.</p>
          </div>
          <button onClick={onClose} className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all">
            <X size={15} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-thin px-5 py-5">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            <div className="flex justify-center mb-5">
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 280, damping: 18, delay: 0.1 }}
                className="w-12 h-12 rounded-full bg-green-light flex items-center justify-center"
              >
                <Check size={22} className="text-green-dark" strokeWidth={2.5} />
              </motion.div>
            </div>

            <p className="text-center text-[13px] text-gray-600 mb-5 leading-relaxed">
              You reviewed the response across all dimensions. The revised version reflects your evaluation.
            </p>

            <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 mb-4">
              <p className="text-[10px] font-medium tracking-widest text-gray-400 uppercase mb-3">You reviewed</p>
              <div className="space-y-2">
                {TABS.map((tab, i) => (
                  <motion.div
                    key={tab.id}
                    initial={{ opacity: 0, x: -4 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 + i * 0.06 }}
                    className="flex items-center gap-2.5"
                  >
                    <div className="w-4 h-4 rounded-full bg-green-light flex items-center justify-center flex-shrink-0">
                      <Check size={9} className="text-green-dark" strokeWidth={2.5} />
                    </div>
                    <span className="text-[12.5px] text-gray-700">{tab.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="px-5 py-4 border-t border-gray-100 flex-shrink-0">
          <button
            onClick={onClose}
            className="w-full py-3 flex items-center justify-center gap-2 border border-gray-200 hover:bg-gray-50 text-gray-700 text-[13px] font-medium rounded-xl transition-all duration-150 active:scale-[0.98]"
          >
            <ArrowLeft size={14} /> Return to Chat
          </button>
        </div>
      </div>
    )
  }

  /* ── Evaluation Progress Indicator ── */
  const reviewedCount = visited.size

  /* ── Main panel ── */
  return (
    <div className="h-full flex flex-col bg-white" style={{ minWidth: 320 }}>
      <div className="px-5 pt-5 pb-0 border-b border-gray-100 flex-shrink-0">

        {/* Title row */}
        <div className="flex items-start justify-between mb-1">
          <div>
            <h2 className="text-[15px] font-medium text-gray-900">Evaluation Workspace</h2>
            <p className="text-[11px] text-gray-400 tracking-wide mt-0.5">Evaluate before you act.</p>
          </div>
          <button onClick={onClose} className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all flex-shrink-0 mt-0.5">
            <X size={15} />
          </button>
        </div>

        {/* Progress indicator */}
        <div className="mt-3 mb-2">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-medium text-gray-400 uppercase tracking-widest">Evaluation progress</span>
            <span className="text-[10px] font-medium text-gray-500 tabular-nums">{reviewedCount} / {TABS.length} reviewed</span>
          </div>
          <div className="flex gap-1 mb-1">
            {TABS.map((tab, i) => (
              <div key={tab.id} title={tab.label} className="relative flex-1 h-[3px] rounded-full bg-gray-100 overflow-hidden">
                <motion.div
                  className="absolute inset-0 rounded-full"
                  initial={{ scaleX: 0, originX: '0%' }}
                  animate={{
                    scaleX: visited.has(i) ? 1 : 0,
                    backgroundColor: activeTab === i ? '#185FA5' : '#639922',
                  }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                />
              </div>
            ))}
          </div>
          <div className="flex gap-1">
            {TABS.map((_, i) => (
              <div key={i} className="flex-1 flex justify-center h-3">
                <AnimatePresence>
                  {visited.has(i) && activeTab !== i && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }}
                      transition={{ duration: 0.15 }}
                    >
                      <Check size={8} className="text-green-dark" strokeWidth={3} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex overflow-x-auto -mb-px mt-1">
          {TABS.map((tab, i) => (
            <button
              key={tab.id}
              onClick={() => handleSetTab(i)}
              className={`px-3 py-2 text-[11px] font-medium whitespace-nowrap border-b-2 transition-all duration-150 ${
                activeTab === i ? 'border-accent-DEFAULT text-accent-DEFAULT' : 'border-transparent text-gray-400 hover:text-gray-600'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab body */}
      <div className="flex-1 overflow-y-auto scrollbar-thin px-5 py-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -3 }}
            transition={{ duration: 0.18 }}
          >
            <ActiveTab />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-gray-100 flex-shrink-0">

        {/* Pre-revision: Revise button */}
        {!isRevised && (
          <button
            onClick={handleRevise} disabled={revising}
            className="w-full py-3 bg-gray-900 hover:bg-gray-800 disabled:opacity-60 text-white text-[13px] font-medium rounded-xl transition-all duration-150 active:scale-[0.98]"
          >
            {revising ? 'Applying insights…' : 'Revise Using Insights'}
          </button>
        )}

        {/* Post-revision: Changes Made + Checklist */}
        {isRevised && !isAccepted && (
          <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>

            {/* Revision impact summary */}
            <div className="mb-4 p-3 bg-gray-50 border border-gray-100 rounded-xl">
              <p className="text-[10px] font-medium tracking-widest text-gray-400 uppercase mb-2.5">Changes made</p>
              <div className="space-y-2">
                {REVISION_CHANGES.map((group) => (
                  <div key={group.type} className="flex gap-2 items-start">
                    <span className={`text-[10px] font-medium flex-shrink-0 mt-0.5 ${group.type === 'added' ? 'text-green-dark' : 'text-accent-DEFAULT'}`}>
                      {group.type === 'added' ? 'Added' : 'Improved'}
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className={`text-[10.5px] px-1.5 py-0.5 rounded-md ${
                            group.type === 'added' ? 'bg-green-light text-green-dark' : 'bg-accent-light text-accent-dark'
                          }`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Checklist */}
            <p className="text-[13px] font-medium text-gray-900 mb-2">Before you use this</p>
            <div className="mb-2">
              {CHECKLIST_ITEMS.map((item, i) => (
                <button
                  key={i} onClick={() => toggleCheck(i)}
                  className="w-full flex items-center gap-3 py-2.5 border-b border-gray-100 last:border-0 text-left hover:bg-gray-50 -mx-1 px-1 rounded transition-colors"
                >
                  <motion.div
                    animate={checks[i] ? { backgroundColor: '#185FA5', borderColor: '#185FA5' } : { backgroundColor: '#fff', borderColor: '#d1d5db' }}
                    transition={{ duration: 0.15 }}
                    className="w-[18px] h-[18px] rounded-[4px] border-[1.5px] flex items-center justify-center flex-shrink-0"
                  >
                    <AnimatePresence>
                      {checks[i] && (
                        <motion.svg initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }}
                          width="10" height="10" viewBox="0 0 10 10" fill="none"
                        >
                          <path d="M2 5l2.5 2.5L8 3" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                        </motion.svg>
                      )}
                    </AnimatePresence>
                  </motion.div>
                  <span className="text-[12.5px] text-gray-700 leading-snug">{item}</span>
                </button>
              ))}
            </div>

            {/* Gated helper text */}
            <AnimatePresence mode="wait">
              {!allChecked ? (
                <motion.p key="pending" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="text-center text-[11px] text-gray-400 mb-2"
                >
                  {checkedCount === 0 ? 'Complete all checks before continuing.' : `${4 - checkedCount} check${4 - checkedCount > 1 ? 's' : ''} remaining.`}
                </motion.p>
              ) : (
                <motion.p key="ready" initial={{ opacity: 0, y: 2 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="text-center text-[11px] text-green-dark font-medium mb-2"
                >
                  All checks complete — ready to accept.
                </motion.p>
              )}
            </AnimatePresence>

            {/* Gated Accept button */}
            <motion.button
              onClick={allChecked ? onAccept : undefined}
              animate={{ opacity: allChecked ? 1 : 0.3 }}
              transition={{ duration: 0.25 }}
              className={`w-full py-3 bg-accent-DEFAULT text-white text-[13px] font-medium rounded-xl transition-transform duration-150 ${allChecked ? 'cursor-pointer active:scale-[0.98]' : 'cursor-not-allowed'}`}
            >
              Accept Revision
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  )
}
