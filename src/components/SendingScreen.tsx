import React, { useEffect } from 'react';

interface SendingScreenProps {
  onComplete: () => void;
}

export function SendingScreen({ onComplete }: SendingScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 1900);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="flex flex-col h-full bg-[#F8F9FA] text-[#1A1F24]">
      {/* Centered 3D Spinning Gold Coin & Status */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-20">
        <div className="relative w-44 h-44 flex items-center justify-center perspective-800">
          {/* Flying Mini Green Paper Plane */}
          <div className="absolute z-10 pointer-events-none animate-plane-pass">
            <svg viewBox="0 0 24 24" className="w-5 h-5 drop-shadow-sm" fill="none">
              <path
                d="M2.5 11.5L21 4L14.5 20L11 13.5L2.5 11.5Z"
                fill="#00B156"
              />
              <path
                d="M21 4L11 13.5"
                stroke="#077A3E"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* 3D Spinning Gold PayPak Coin */}
          <div className="relative z-20 w-28 h-28 animate-coin-spin">
            {/* Front face */}
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 w-full h-full drop-shadow-[0_10px_20px_rgba(189,147,58,0.28)]"
              style={{ backfaceVisibility: 'hidden' }}
            >
              <defs>
                <radialGradient id="sendingCoinFront" cx="35%" cy="30%" r="72%">
                  <stop offset="0%" stopColor="#FAEBBC" />
                  <stop offset="55%" stopColor="#E1BD67" />
                  <stop offset="100%" stopColor="#BE9239" />
                </radialGradient>
              </defs>
              <circle cx="50" cy="50" r="46" fill="url(#sendingCoinFront)" stroke="#B58932" strokeWidth="2.5" />
              <circle cx="50" cy="50" r="38.5" fill="none" stroke="#F8E7B6" strokeOpacity="0.65" strokeWidth="1.5" />
              <path
                d="M38 71V30H53.5C61.2 30 66.2 34.4 66.2 41.2C66.2 48 61.2 52.5 53.5 52.5H45.8V71H38Z"
                fill="#00B156"
              />
              <path
                d="M45.8 36.8V45.8H52.8C56.4 45.8 58.6 44 58.6 41.2C58.6 38.4 56.4 36.8 52.8 36.8H45.8Z"
                fill="#E8C87A"
              />
              <path
                d="M34 75.5C43 80.5 57 80.5 66 75.5"
                stroke="#00B156"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </svg>

            {/* Back face */}
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 w-full h-full"
              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
            >
              <defs>
                <radialGradient id="sendingCoinBack" cx="65%" cy="30%" r="72%">
                  <stop offset="0%" stopColor="#FAEBBC" />
                  <stop offset="55%" stopColor="#E1BD67" />
                  <stop offset="100%" stopColor="#BE9239" />
                </radialGradient>
              </defs>
              <circle cx="50" cy="50" r="46" fill="url(#sendingCoinBack)" stroke="#B58932" strokeWidth="2.5" />
              <circle cx="50" cy="50" r="38.5" fill="none" stroke="#F8E7B6" strokeOpacity="0.65" strokeWidth="1.5" />
              <path
                d="M38 71V30H53.5C61.2 30 66.2 34.4 66.2 41.2C66.2 48 61.2 52.5 53.5 52.5H45.8V71H38Z"
                fill="#00B156"
              />
              <path
                d="M45.8 36.8V45.8H52.8C56.4 45.8 58.6 44 58.6 41.2C58.6 38.4 56.4 36.8 52.8 36.8H45.8Z"
                fill="#E8C87A"
              />
              <path
                d="M34 75.5C43 80.5 57 80.5 66 75.5"
                stroke="#00B156"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        <h1 className="mt-2 text-[22px] font-bold text-[#1A1F24] tracking-tight">
          Sending Money
        </h1>
        <p className="mt-1.5 text-[14px] font-medium text-[#5A6470]">
          Please wait
        </p>
      </div>
    </div>
  );
}
