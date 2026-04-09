import React from 'react'

interface TopRifasLogoProps {
  size?: number
}

const TopRifasLogo: React.FC<TopRifasLogoProps> = ({ size = 40 }) => {
  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      className="block"
    >
      <circle cx="100" cy="100" r="95" fill="black" stroke="#39FF14" stroke-width="6"
              filter="url(#neon)"/>
      <defs>
        <filter id="neon">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      <text x="100" y="85" text-anchor="middle" font-family="Impact,sans-serif"
            font-size="36" fill="#F5C842" font-weight="900">TOP</text>
      <text x="100" y="140" text-anchor="middle" font-family="Impact,sans-serif"
            font-size="52" fill="#39FF14" font-weight="900">RIFAS</text>
      <!-- Trevo simplificado -->
      <text x="158" y="75" font-size="22" fill="#2D6A2D">☘</text>
    </svg>
  )
}

export default TopRifasLogo