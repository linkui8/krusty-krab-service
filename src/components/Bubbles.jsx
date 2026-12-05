import React from 'react'

export default function Bubbles() {
    const bubbles = [
        { size: 60, left: '5%',  delay: '0s',   duration: '12s', wobble: '4s' },
        { size: 30, left: '12%', delay: '2s',   duration: '9s',  wobble: '3s' },
        { size: 80, left: '20%', delay: '1s',   duration: '15s', wobble: '5s' },
        { size: 25, left: '28%', delay: '3.5s', duration: '8s',  wobble: '2.5s' },
        { size: 50, left: '35%', delay: '0.5s', duration: '11s', wobble: '4s' },
        { size: 35, left: '42%', delay: '4s',   duration: '10s', wobble: '3.5s' },
        { size: 70, left: '50%', delay: '2.5s', duration: '14s', wobble: '5s' },
        { size: 20, left: '58%', delay: '1.5s', duration: '7s',  wobble: '2s' },
        { size: 45, left: '65%', delay: '3s',   duration: '12s', wobble: '4s' },
        { size: 90, left: '72%', delay: '0.8s', duration: '16s', wobble: '6s' },
        { size: 28, left: '80%', delay: '4.5s', duration: '9s',  wobble: '3s' },
        { size: 55, left: '88%', delay: '2.2s', duration: '13s', wobble: '4.5s' },
        { size: 38, left: '95%', delay: '1.2s', duration: '10s', wobble: '3.5s' },
        { size: 22, left: '8%',  delay: '5s',   duration: '8s',  wobble: '2.5s' },
        { size: 65, left: '45%', delay: '6s',   duration: '15s', wobble: '5.5s' },
    ];

    return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {bubbles.map((b, i) => (
        <div
          key={i}
          className="bubble absolute rounded-full"
          style={{
            width: b.size,
            height: b.size,
            left: b.left,
            bottom: '-120px',
            animationDelay: b.delay,
            animationDuration: b.duration,
          }}
        >
          {/* Блик — как в мультике */}
          <span
            className="absolute rounded-full bg-white/70"
            style={{
              width: b.size * 0.25,
              height: b.size * 0.25,
              top: '15%',
              left: '20%',
            }}
          />
          <span
            className="absolute rounded-full bg-white/40"
            style={{
              width: b.size * 0.12,
              height: b.size * 0.12,
              top: '55%',
              left: '60%',
            }}
          />
        </div>
      ))}
    </div>
  );
}