import { ImageResponse } from 'next/og'

export const alt = 'Omkar Mozar — Senior Staff Software Engineer building AI and distributed systems'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px',
        background: '#090b09',
        color: '#fafaf9',
        fontFamily: 'Arial, sans-serif',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, color: '#bef264', fontSize: 22, letterSpacing: 6, textTransform: 'uppercase' }}>
          <div style={{ width: 16, height: 16, borderRadius: 999, background: '#bef264' }} /> Portfolio · Pune, India
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3 }}>Omkar Mozar</div>
          <div style={{ fontSize: 33, color: '#bef264' }}>Senior Staff Software Engineer</div>
          <div style={{ fontSize: 25, color: '#a1a1aa' }}>Agentic AI · Distributed Systems · Scalable SaaS</div>
        </div>
        <div style={{ width: 150, height: 5, background: '#bef264', borderRadius: 999 }} />
      </div>
    ),
    size,
  )
}
