import React from "react"
import { colors } from "./colors"

export const icons = {
  delete: (
    <svg width="18px" height="18px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5.73708 6.54391V18.9857C5.73708 19.7449 6.35257 20.3604 7.11182 20.3604H16.8893C17.6485 20.3604 18.264 19.7449 18.264 18.9857V6.54391M2.90906 6.54391H21.0909" stroke={colors.primaryWhite} strokeWidth="1.7" strokeLinecap="round" />
      <path d="M8 6V4.41421C8 3.63317 8.63317 3 9.41421 3H14.5858C15.3668 3 16 3.63317 16 4.41421V6" stroke={colors.primaryWhite} strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  ),

  add: (
    <svg fill={colors.primaryWhite} width="18px" height="18px" viewBox="0 0 24 24" id="plus" data-name="Line Color" xmlns="http://www.w3.org/2000/svg" className="icon line-color">
      <path id="primary" d="M5,12H19M12,5V19" style={{ fill: 'none', stroke: colors.primaryWhite, strokeLinecap: 'round', strokeLinejoin: 'round', strokeWidth: 2 }} />
    </svg>
  ),

  edit: (
    <svg fill={colors.primaryWhite} width="18px" height="18px" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M22,7.24a1,1,0,0,0-.29-.71L17.47,2.29A1,1,0,0,0,16.76,2a1,1,0,0,0-.71.29L13.22,5.12h0L2.29,16.05a1,1,0,0,0-.29.71V21a1,1,0,0,0,1,1H7.24A1,1,0,0,0,8,21.71L18.87,10.78h0L21.71,8a1.19,1.19,0,0,0,.22-.33,1,1,0,0,0,0-.24.7.7,0,0,0,0-.14ZM6.83,20H4V17.17l9.93-9.93,2.83,2.83ZM18.17,8.66,15.34,5.83l1.42-1.41,2.82,2.82Z" />
    </svg>
  ),

  view: (
    <svg width="18px" height="18px" viewBox="0 0 1024 1024" className="icon" xmlns="http://www.w3.org/2000/svg">
      <path fill={colors.primaryWhite} d="M512 160c320 0 512 352 512 352S832 864 512 864 0 512 0 512s192-352 512-352zm0 64c-225.28 0-384.128 208.064-436.8 288 52.608 79.872 211.456 288 436.8 288 225.28 0 384.128-208.064 436.8-288-52.608-79.872-211.456-288-436.8-288zm0 64a224 224 0 110 448 224 224 0 010-448zm0 64a160.192 160.192 0 00-160 160c0 88.192 71.744 160 160 160s160-71.808 160-160-71.744-160-160-160z"/>
    </svg>
  )
} as const

export type IconName = keyof typeof icons
export type IconComponent = React.ReactNode