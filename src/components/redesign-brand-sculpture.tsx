'use client'

import { useId, type CSSProperties } from 'react'

const pieces = [
  'M8 8h61c2.5 0 4.4 2 4.1 4.5l-5 46.8c-.2 2.1-2 3.7-4.1 3.7H8a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4Z',
  'M8 69h57c2.4 0 4.3 2 4 4.4l-8 56.2c-1.5 10.5-9.6 17.4-20.1 17.4H27c-12.7 0-23-10.3-23-23V73a4 4 0 0 1 4-4Z',
  'M82 8h24c15.2 0 27 12 27 27.2V143a4 4 0 0 1-4 4H70c-2.5 0-4.4-2.1-4.1-4.5l12-130.8C78.2 9.6 79.9 8 82 8Z',
]

export function RedesignBrandSculpture() {
  const id = useId().replace(/:/g, '')
  return <div className="ask-close-sculpture" aria-hidden="true">
    <div className="ask-sculpture-shadow" />
    <div className="ask-sculpture-model">{pieces.map((path, index) => <div className={`ask-sculpture-piece ask-sculpture-piece-${index}`} key={path}>
      {Array.from({ length: 9 }, (_, layer) => <svg key={layer} className="ask-sculpture-depth" style={{ '--depth': `${layer * 2}px` } as CSSProperties} viewBox="0 0 140 150" fill="none"><path d={path} /></svg>)}
      <svg className="ask-sculpture-face" viewBox="0 0 140 150" fill="none">
        <defs><linearGradient id={`${id}-${index}`} x1="10" y1="0" x2="118" y2="150" gradientUnits="userSpaceOnUse"><stop stopColor={index === 2 ? '#d6f4ff' : '#d5ffef'} /><stop offset=".32" stopColor={index === 2 ? '#70bac6' : '#84ffca'} /><stop offset=".63" stopColor={index === 2 ? '#2d5264' : '#287563'} /><stop offset="1" stopColor={index === 2 ? '#172b40' : '#14382f'} /></linearGradient></defs>
        <path d={path} fill={`url(#${id}-${index})`} stroke={index === 2 ? '#b2e5f7' : '#b4ffe1'} strokeWidth=".65" />
        <path className="ask-sculpture-specular" d={path} pathLength="100" stroke="#effffa" strokeWidth="1.1" />
      </svg>
    </div>)}</div>
  </div>
}
