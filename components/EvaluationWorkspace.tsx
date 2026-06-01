'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import TopBar from './TopBar'
import ChatArea from './ChatArea'
import EvalPanel from './EvalPanel'

export type AppState = 'initial' | 'panel-open' | 'revised' | 'accepted'

export default function EvaluationWorkspace() {
  const [appState, setAppState] = useState<AppState>('initial')
  const [activeTab, setActiveTab] = useState(0)

  const openPanel = () => { setAppState('panel-open'); setActiveTab(0) }
  const closePanel = () => setAppState(s => s === 'accepted' ? 'accepted' : 'initial')
  const doRevise = () => setAppState('revised')
  const doAccept = () => setAppState('accepted')

  const panelOpen = appState !== 'initial'

  return (
    <div className="h-screen flex flex-col bg-white overflow-hidden">
      <TopBar />
      <div className="flex flex-1 overflow-hidden">
        <motion.div
          className="flex flex-col overflow-hidden"
          animate={{ flex: panelOpen ? '0 0 60%' : '1 1 100%' }}
          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        >
          <ChatArea appState={appState} onOpenPanel={openPanel} />
        </motion.div>

        <AnimatePresence>
          {panelOpen && (
            <motion.div
              key="panel"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: '40%', opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
              className="flex-shrink-0 border-l border-gray-100 overflow-hidden"
            >
              <EvalPanel
                appState={appState}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                onClose={closePanel}
                onRevise={doRevise}
                onAccept={doAccept}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
