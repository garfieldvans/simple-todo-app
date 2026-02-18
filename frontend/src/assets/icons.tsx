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
      <path fill={colors.primaryWhite} d="M512 160c320 0 512 352 512 352S832 864 512 864 0 512 0 512s192-352 512-352zm0 64c-225.28 0-384.128 208.064-436.8 288 52.608 79.872 211.456 288 436.8 288 225.28 0 384.128-208.064 436.8-288-52.608-79.872-211.456-288-436.8-288zm0 64a224 224 0 110 448 224 224 0 010-448zm0 64a160.192 160.192 0 00-160 160c0 88.192 71.744 160 160 160s160-71.808 160-160-71.744-160-160-160z" />
    </svg>
  ),

  pending: (
    <svg width="18px" height="18px" viewBox="0 0 1024 1024" className="icon" version="1.1" xmlns="http://www.w3.org/2000/svg">
      <path d="M511.9 183c-181.8 0-329.1 147.4-329.1 329.1s147.4 329.1 329.1 329.1c181.8 0 329.1-147.4 329.1-329.1S693.6 183 511.9 183z m0 585.2c-141.2 0-256-114.8-256-256s114.8-256 256-256 256 114.8 256 256-114.9 256-256 256z" fill={colors.primaryWhite} />
      <path d="M548.6 365.7h-73.2v161.4l120.5 120.5 51.7-51.7-99-99z" fill={colors.primaryWhite} />
    </svg>
  ),

  completed: (
    <svg fill={colors.primaryWhite} width="18px" height="18px" viewBox="0 0 1920 1920" xmlns="http://www.w3.org/2000/svg">
      <path d="M960 1807.059c-467.125 0-847.059-379.934-847.059-847.059 0-467.125 379.934-847.059 847.059-847.059 467.125 0 847.059 379.934 847.059 847.059 0 467.125-379.934 847.059-847.059 847.059M960 0C430.645 0 0 430.645 0 960s430.645 960 960 960 960-430.645 960-960S1489.355 0 960 0M854.344 1157.975 583.059 886.69l-79.85 79.85 351.135 351.133L1454.4 717.617l-79.85-79.85-520.206 520.208Z" fill-rule="evenodd" />
    </svg>
  ),

  inprogress: (
    <svg fill={colors.primaryWhite} width="18px" height="18px" viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg">
      <title />
      <path d="M90,15.75H66a6,6,0,0,0,0,12h9.5156L54,49.2656,34.2422,29.5078a5.9979,5.9979,0,0,0-8.4844,0l-24,24a5.9994,5.9994,0,0,0,8.4844,8.4844L30,42.2344,49.7578,61.9922a5.9979,5.9979,0,0,0,8.4844,0L84,36.2344V45.75a6,6,0,0,0,12,0v-24A5.9966,5.9966,0,0,0,90,15.75Z" />
    </svg>
  ),

  sort: (
    <svg width="18px" height="18px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6.293 4.293a1 1 0 0 1 1.414 0l4 4a1 1 0 0 1-1.414 1.414L8 7.414V19a1 1 0 1 1-2 0V7.414L3.707 9.707a1 1 0 0 1-1.414-1.414l4-4zM16 16.586V5a1 1 0 1 1 2 0v11.586l2.293-2.293a1 1 0 0 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4a1 1 0 0 1 1.414-1.414L16 16.586z" fill={colors.primaryWhite} />
    </svg>
  )
} as const

export type IconName = keyof typeof icons
export type IconComponent = React.ReactNode