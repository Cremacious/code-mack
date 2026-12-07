import { ImageResponse } from 'next/og';

export const alt = 'CodeMack, app and web development studio';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 80,
          background: 'linear-gradient(180deg, #5fb8ff 0%, #1670c8 30%, #0a3a82 65%, #03102a 100%)',
          color: '#fff',
        }}
      >
        <div style={{ display: 'flex', fontSize: 84, fontWeight: 800, letterSpacing: -2 }}>
          <span style={{ color: '#8fd4ff' }}>{'<'}</span>CODE<span style={{ color: '#8fd4ff' }}>{'://'}</span>MACK
          <span style={{ color: '#8fd4ff' }}>{'/>'}</span>
        </div>
        <div style={{ fontSize: 44, marginTop: 24, fontWeight: 700 }}>Apps and websites, built to ship.</div>
        <div style={{ fontSize: 30, marginTop: 20, opacity: 0.85 }}>
          Mobile apps · Custom websites · Affordable hosting · Sarasota, FL
        </div>
      </div>
    ),
    { ...size },
  );
}
