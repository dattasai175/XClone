import { useState } from 'react'
import { Plus } from 'lucide-react'
import { motion } from 'framer-motion'
import PostComposer from './PostComposer'

export default function FloatingPostButton() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-40 bg-x-blue hover:bg-x-blue-hover text-white rounded-full p-4 shadow-lg"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Plus className="w-6 h-6 lg:hidden" />
        <span className="hidden lg:block px-6 py-2 font-bold text-lg">Post</span>
      </motion.button>

      {isOpen && <PostComposer onClose={() => setIsOpen(false)} />}
    </>
  )
}

