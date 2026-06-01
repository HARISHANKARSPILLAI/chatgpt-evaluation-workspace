'use client'

import { motion } from 'framer-motion'
import { Layers, ArrowRight } from 'lucide-react'
import { AppState } from './EvaluationWorkspace'
import { ORIGINAL_SUMMARY, REVISED_SUMMARY } from './data'
import clsx from 'clsx'

interface Props {
  appState: AppState
  onOpenPanel: () => void
}

function ResumeText({ appState }: { appState: AppState }) {
  const isRevised = appState === 'revised' || appState === 'accepted'

  if (!isRevised) {
    return (
      <div className="text-sm leading-relaxed text-gray-800 space-y-3">
        <p>{ORIGINAL_SUMMARY.p1}</p>
        <p>{ORIGINAL_SUMMARY.p2}</p>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="text-sm leading-relaxed text-gray-800 space-y-3"
    >
      <p>
        {REVISED_SUMMARY.p1.map((seg, i) => (
          <motion.span
            key={i}
            initial={seg.highlight ? { backgroundColor: '#B5D4F4' } : {}}
            animate={seg.highlight ? { backgroundColor: '#E6F1FB' } : {}}
            transition={{ duration: 1.2, delay: i * 0.1 }}
            className={clsx(seg.highlight && 'text-accent-dark rounded-sm px-0.5')}
          >
            {seg.text}
          </motion.span>
        ))}
      </p>
      <p>
        {REVISED_SUMMARY.p2.map((seg, i) => (
          <motion.span
            key={i}
            initial={seg.highlight ? { backgroundColor: '#B5D4F4' } : {}}
            animate={seg.highlight ? { backgroundColor: '#E6F1FB' } : {}}
            transition={{ duration: 1.2, delay: 0.3 + i * 0.1 }}
            className={clsx(seg.highlight && 'text-accent-dark rounded-sm px-0.5')}
          >
            {seg.text}
          </motion.span>
        ))}
      </p>
    </motion.div>
  )
}

export default function ChatArea({ appState, onOpenPanel }: Props) {
  const panelOpen = appState !== 'initial'

  return (
    <div className="flex-1 overflow-y-auto scrollbar-thin">
      <div className="max-w-2xl mx-auto px-6 py-8 space-y-8">

        {/* User message */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-end"
        >
          <div className="bg-gray-900 text-white text-sm rounded-2xl rounded-tr-sm px-4 py-2.5 max-w-sm leading-relaxed">
            Improve my resume summary for a software engineering internship.
          </div>
        </motion.div>

        {/* AI response */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex gap-3 items-start"
        >
          <div className="w-7 h-7 rounded-full bg-gray-900 flex items-center justify-center flex-shrink-0 mt-0.5">
            <svg viewBox="0 0 41 41" width="14" height="14" fill="white">
              <path d="M37.532 16.87a9.963 9.963 0 0 0-.856-8.184 10.078 10.078 0 0 0-10.855-4.835 9.964 9.964 0 0 0-6.205-3.498 10.079 10.079 0 0 0-11.783 4.908 9.964 9.964 0 0 0-6.6 4.487 10.078 10.078 0 0 0 1.24 11.817 9.965 9.965 0 0 0 .856 8.185 10.079 10.079 0 0 0 10.855 4.835 9.965 9.965 0 0 0 6.205 3.498 10.079 10.079 0 0 0 11.783-4.908 9.965 9.965 0 0 0 6.6-4.487 10.079 10.079 0 0 0-1.24-11.817zm-17.208 23.596a7.473 7.473 0 0 1-4.811-1.73l.237-.134 7.986-4.611a1.297 1.297 0 0 0 .655-1.134V19.054l3.366 1.944a.12.12 0 0 1 .066.092v9.299a7.505 7.505 0 0 1-7.499 7.077z" />
            </svg>
          </div>

          <div className="flex-1 space-y-4">
            <p className="text-sm text-gray-500">
              Here&apos;s an improved version of your resume summary:
            </p>

            {/* Resume card */}
            <div className="border border-gray-200 rounded-xl p-5 bg-gray-50/60">
              <ResumeText appState={appState} />
            </div>

            {/* Insight card — hide after panel opened */}
            {appState === 'initial' && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="border border-accent-mid rounded-xl overflow-hidden"
              >
                <div className="bg-accent-light px-4 py-3 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-accent-DEFAULT" />
                  <span className="text-xs font-medium text-accent-dark tracking-wide uppercase">
                    Evaluation Workspace
                  </span>
                </div>
                <div className="px-4 py-4 bg-white">
                  <p className="text-sm text-gray-500 leading-relaxed mb-4">
                    Before using this response, review the assumptions made, missing context, and alternative perspectives that could strengthen your result.
                  </p>
                  <button
                    onClick={onOpenPanel}
                    className="w-full flex items-center justify-center gap-2 bg-accent-DEFAULT hover:bg-accent-dark text-white text-sm font-medium py-2.5 px-4 rounded-lg transition-all duration-150 active:scale-[0.98]"
                  >
                    <Layers size={15} />
                    Open Evaluation Workspace
                    <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Accepted state message */}
            {appState === 'accepted' && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-sm text-gray-400"
              >
                <div className="w-4 h-4 rounded-full bg-green-DEFAULT flex items-center justify-center flex-shrink-0">
                  <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                    <path d="M1.5 4l2 2 3-3" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                Revision accepted. Good luck with your applications.
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
