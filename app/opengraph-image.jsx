import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'Sheba Travels International — Umrah Packages & Air Ticketing';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '56px 64px',
          background: 'linear-gradient(135deg, #064e3b 0%, #0f172a 55%, #1d5ce6 100%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Top Brand Badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              background: 'rgba(255, 255, 255, 0.14)',
              border: '1px solid rgba(255, 255, 255, 0.28)',
              padding: '10px 22px',
              borderRadius: 999,
              fontSize: 22,
              fontWeight: 700,
              color: '#fde68a',
            }}
          >
            <span>✦ SHEBA TRAVELS INTERNATIONAL</span>
          </div>

          <div
            style={{
              fontSize: 20,
              color: 'rgba(255, 255, 255, 0.85)',
              fontWeight: 600,
            }}
          >
            Dhaka, Bangladesh
          </div>
        </div>

        {/* Center Main Headline */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
            maxWidth: 980,
          }}
        >
          <div
            style={{
              fontSize: 60,
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              color: '#ffffff',
            }}
          >
            Umrah Packages, Custom Builder & Air Ticketing
          </div>

          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              color: 'rgba(255, 255, 255, 0.88)',
            }}
          >
            Haram-proximity hotels • Step-by-step custom package builder • Domestic & international flights
          </div>
        </div>

        {/* Bottom Highlights Strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 20,
          }}
        >
          <div
            style={{
              background: '#10b981',
              color: '#062c22',
              padding: '12px 24px',
              borderRadius: 14,
              fontSize: 22,
              fontWeight: 800,
            }}
          >
            7, 10 & 14 Days Umrah Packages
          </div>

          <div
            style={{
              background: 'rgba(255, 255, 255, 0.14)',
              border: '1px solid rgba(255, 255, 255, 0.28)',
              color: '#ffffff',
              padding: '12px 24px',
              borderRadius: 14,
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            shebatravels.net
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}