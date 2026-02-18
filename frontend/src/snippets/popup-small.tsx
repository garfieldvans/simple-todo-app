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
    <div style={overlayStyle} onClick={onClose}>
      <div style={popupContainerStyle} onClick={(e) => e.stopPropagation()}>
        <div style={headerStyle}>
          <h2 style={{ margin: 0, color: colors.neutral.dark, fontSize: '18px' }}>
            {title}
          </h2>
          <button
            onClick={onClose}
            style={closeButtonStyle}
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

        <div style={contentStyle}>
          {children}
        </div>
      </div>
    </div>
  )
}

const overlayStyle: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 999
}

const popupContainerStyle: React.CSSProperties = {
  width: '500px',
  height: '80dvh',
  backgroundColor: 'white',
  borderRadius: '12px',
  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
  animation: 'slideIn 0.3s ease-out'
}

const headerStyle: React.CSSProperties = {
  padding: '16px 20px',
  borderBottom: `1px solid ${colors.neutral.border}`,
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  flexShrink: 0
}

const closeButtonStyle: React.CSSProperties = {
  background: 'transparent',
  border: 'none',
  fontSize: '24px',
  cursor: 'pointer',
  color: colors.neutral.text,
  padding: '0',
  width: '32px',
  height: '32px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '6px',
  transition: 'background-color 0.2s'
}

const contentStyle: React.CSSProperties = {
  padding: '20px',
  overflowY: 'auto',
  flex: 1,
  color: colors.neutral.text,
  fontSize: '14px'
}
