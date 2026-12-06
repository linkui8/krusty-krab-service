import React from 'react'

export default function Bubbles() {
    const bubbles = [
    { size: 60, left: '3%',   delay: '0s',    duration: '12s' },
    { size: 30, left: '8%',   delay: '0.4s',  duration: '9s'  },
    { size: 80, left: '14%',  delay: '0.8s',  duration: '15s' },
    { size: 25, left: '19%',  delay: '1.2s',  duration: '8s'  },
    { size: 50, left: '24%',  delay: '0.3s',  duration: '11s' },
    { size: 35, left: '29%',  delay: '1.6s',  duration: '10s' },
    { size: 70, left: '34%',  delay: '0.9s',  duration: '14s' },
    { size: 20, left: '39%',  delay: '2.0s',  duration: '7s'  },
    { size: 45, left: '44%',  delay: '1.1s',  duration: '12s' },
    { size: 90, left: '49%',  delay: '0.5s',  duration: '16s' },
    { size: 28, left: '54%',  delay: '1.8s',  duration: '9s'  },
    { size: 55, left: '59%',  delay: '0.7s',  duration: '13s' },
    { size: 38, left: '64%',  delay: '1.4s',  duration: '10s' },
    { size: 22, left: '69%',  delay: '2.2s',  duration: '8s'  },
    { size: 65, left: '74%',  delay: '0.2s',  duration: '15s' },
    { size: 32, left: '79%',  delay: '1.0s',  duration: '9s'  },
    { size: 48, left: '84%',  delay: '1.7s',  duration: '12s' },
    { size: 26, left: '89%',  delay: '0.6s',  duration: '8s'  },
    { size: 58, left: '94%',  delay: '1.3s',  duration: '14s' },
    { size: 34, left: '98%',  delay: '2.4s',  duration: '10s' },
    { size: 42, left: '12%',  delay: '2.6s',  duration: '11s' },
    { size: 36, left: '37%',  delay: '2.8s',  duration: '9s'  },
    { size: 52, left: '62%',  delay: '3.0s',  duration: '13s' },
    { size: 24, left: '87%',  delay: '3.2s',  duration: '7s'  },
    { size: 46, left: '17%',  delay: '3.4s',  duration: '12s' },
    { size: 68, left: '42%',  delay: '3.6s',  duration: '15s' },
    { size: 29, left: '67%',  delay: '3.8s',  duration: '8s'  },
    { size: 54, left: '92%',  delay: '4.0s',  duration: '14s' },
    { size: 40, left: '2%',  delay: '0.5s', duration: '11s' },
    { size: 55, left: '6%',  delay: '1.8s', duration: '13s' },
    { size: 28, left: '10%', delay: '3.0s', duration: '9s'  },
    { size: 65, left: '15%', delay: '0.9s', duration: '14s' },
    { size: 22, left: '18%', delay: '2.5s', duration: '8s'  },
    { size: 48, left: '22%', delay: '4.0s', duration: '12s' },
    { size: 33, left: '26%', delay: '1.2s', duration: '10s' },
    { size: 58, left: '30%', delay: '3.5s', duration: '15s' },
    { size: 45, left: '86%', delay: '0.7s', duration: '12s' },
    { size: 62, left: '91%', delay: '2.1s', duration: '14s' },
    { size: 28, left: '95%', delay: '1.4s', duration: '9s'  },
    { size: 52, left: '98%', delay: '3.3s', duration: '13s' },
  ];

    return (
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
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