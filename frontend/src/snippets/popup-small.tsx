import { useState } from 'react'
import { colors } from '../assets/colors'

interface PopupSmallProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children?: React.ReactNode
}

export const PopupSmall: React.FC<PopupSmallProps> = ({
  isOpen,
  onClose,
  title = 'Popup',
  children
}) => {
  if (!isOpen) return null

  return (
    <div className='popup-overlay-wrapper' onClick={onClose}>
      <div className='popup-container' onClick={(e) => e.stopPropagation()}>
        <div style={{ borderBottom: `1px solid ${colors.neutral.border}` }} className='popup-header'>
          <h2 style={{ margin: 0, color: colors.neutral.dark, fontSize: '18px' }}>
            {title}
          </h2>
          <button
            className='popup-close-btn'
            onClick={onClose}
            style={{ color: colors.neutral.text }}
            onMouseEnter={(e) => {
              (e.target as HTMLButtonElement).style.backgroundColor = colors.neutral.border
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLButtonElement).style.backgroundColor = 'transparent'
            }}
          >
            ✕
          </button>
        </div>

        <div style={{ color: colors.neutral.text }} className='popup-content'>
          {children}
        </div>
      </div>
    </div>
  )
}

