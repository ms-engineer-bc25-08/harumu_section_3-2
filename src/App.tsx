import React from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import ListPage from '@/pages/ListPage'
import DetailPage from '@/pages/DetailPage'
import { AnimatePresence, motion } from 'framer-motion'

// 1ページ全体を包むアニメーションラッパー
const PageWrap: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -8 }}
    transition={{ duration: 0.18, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
)

export default function App() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrap><ListPage /></PageWrap>} />
        <Route path="/tx/new" element={<PageWrap><DetailPage /></PageWrap>} /> {/* ←追加 */}
        <Route path="/tx/:id" element={<PageWrap><DetailPage /></PageWrap>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  )
}
