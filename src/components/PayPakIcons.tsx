import React from 'react';
import { InstitutionInfo } from '../types/wallet';

export function PayPakCheckAvatar({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <circle cx="22" cy="22" r="20" fill="#0B0F13" />
      <circle cx="22" cy="22" r="14.5" stroke="#00C46A" strokeWidth="2.4" />
      <path
        d="M15.5 22.3L19.8 26.5L28.8 17.5"
        stroke="#00C46A"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PayPakLogoMark({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="paypakBadgeGrad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1B242C" />
          <stop offset="100%" stopColor="#0E1419" />
        </linearGradient>
        <linearGradient id="paypakEmeraldGrad" x1="12" y1="10" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2EE588" />
          <stop offset="100%" stopColor="#00A859" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="34" height="34" rx="11" fill="url(#paypakBadgeGrad)" />
      {/* Interlocking P + Wallet fold */}
      <path
        d="M12.5 29V11H21.4C25.4 11 28 13.3 28 16.9C28 20.5 25.4 22.8 21.4 22.8H16.6V29H12.5Z"
        fill="#FFFFFF"
      />
      <path
        d="M16.6 14.4V19.4H21C22.9 19.4 24.1 18.4 24.1 16.9C24.1 15.4 22.9 14.4 21 14.4H16.6Z"
        fill="#141C22"
      />
      <path
        d="M21.5 25.6L28.5 25.6C29.6 25.6 30.5 26.5 30.5 27.6C30.5 28.7 29.6 29.6 28.5 29.6H19.5"
        stroke="url(#paypakEmeraldGrad)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PayPakAssistantAvatar({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill="#E6F9EE" />
      <circle cx="20" cy="21" r="13" fill="#00A859" />
      <rect x="12" y="15" width="16" height="10" rx="5" fill="#12181E" />
      <circle cx="16.5" cy="20" r="1.8" fill="#52F29D" />
      <circle cx="23.5" cy="20" r="1.8" fill="#52F29D" />
      <path d="M20 5V8.5" stroke="#00A859" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="20" cy="4.5" r="2" fill="#F2C94C" />
    </svg>
  );
}

export function PayPakWalletCardGraphic({ className = 'w-20 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 76" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="walletBody" x1="12" y1="20" x2="72" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#12BA66" />
          <stop offset="100%" stopColor="#078B49" />
        </linearGradient>
        <linearGradient id="coinGold" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5DDA0" />
          <stop offset="100%" stopColor="#D1AE62" />
        </linearGradient>
      </defs>
      <rect x="14" y="24" width="54" height="38" rx="10" fill="url(#walletBody)" />
      <path d="M14 31C14 26.5817 17.5817 23 22 23H60C64.4183 23 68 26.5817 68 31V33H14V31Z" fill="#0C9E55" />
      <rect x="50" y="38" width="22" height="12" rx="6" fill="#087E42" />
      <circle cx="56" cy="44" r="2.5" fill="#E8F9EE" />
      {/* Floating coins */}
      <circle cx="48" cy="18" r="10.5" fill="url(#coinGold)" stroke="#C69D4B" strokeWidth="1.5" />
      <text x="48" y="22" textAnchor="middle" fill="#0A7A40" fontSize="11" fontWeight="800" fontFamily="sans-serif">P</text>
      <circle cx="31" cy="36" r="10" fill="url(#coinGold)" stroke="#C69D4B" strokeWidth="1.5" />
      <text x="31" y="40" textAnchor="middle" fill="#0A7A40" fontSize="11" fontWeight="800" fontFamily="sans-serif">P</text>
      <circle cx="46" cy="54" r="10" fill="url(#coinGold)" stroke="#C69D4B" strokeWidth="1.5" />
      <text x="46" y="58" textAnchor="middle" fill="#0A7A40" fontSize="11" fontWeight="800" fontFamily="sans-serif">P</text>
    </svg>
  );
}

export function BorrowCardGraphic({ className = 'w-20 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 76" fill="none" className={className} aria-hidden="true">
      <rect x="18" y="26" width="48" height="28" rx="4" transform="rotate(-12 18 26)" fill="#13A55C" />
      <rect x="22" y="20" width="48" height="28" rx="4" transform="rotate(-6 22 20)" fill="#1DC973" />
      <rect x="26" y="15" width="48" height="28" rx="4" fill="#A5EBBF" stroke="#13A55C" strokeWidth="1.5" />
      <circle cx="50" cy="29" r="6" fill="#13A55C" fillOpacity="0.25" />
      <circle cx="64" cy="48" r="12" fill="#EED28C" stroke="#C5A049" strokeWidth="1.5" />
      <path d="M64 53V43M64 43L60 47M64 43L68 47" stroke="#0C8C4B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SuccessMedallion({
  radiate = false,
  animateReveal = false,
  className = 'w-28 h-28',
}: {
  radiate?: boolean;
  animateReveal?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative perspective-800 ${className}`} aria-hidden="true">
      <svg viewBox="0 0 140 140" fill="none" className="w-full h-full">
        <defs>
          <radialGradient id="goldCoinGrad" cx="38%" cy="32%" r="70%">
            <stop offset="0%" stopColor="#F5DF9D" />
            <stop offset="58%" stopColor="#DFBA63" />
            <stop offset="100%" stopColor="#C1963E" />
          </radialGradient>
        </defs>
        {radiate && (
          <g
            stroke="#00B85C"
            strokeWidth="3.5"
            strokeLinecap="round"
            className={animateReveal ? 'animate-ticks-burst' : ''}
          >
            <line x1="56" y1="16" x2="59" y2="25" />
            <line x1="84" y1="16" x2="81" y2="25" />
            <line x1="111" y1="32" x2="103" y2="38" />
            <line x1="122" y1="62" x2="112" y2="63" />
            <line x1="114" y1="95" x2="105" y2="90" />
            <line x1="88" y1="118" x2="84" y2="109" />
            <line x1="52" y1="118" x2="56" y2="109" />
            <line x1="26" y1="95" x2="35" y2="90" />
            <line x1="18" y1="62" x2="28" y2="63" />
            <line x1="29" y1="32" x2="37" y2="38" />
          </g>
        )}
        <g
          style={{ transformOrigin: '70px 68px' }}
          className={animateReveal ? 'animate-coin-reveal' : ''}
        >
          <circle cx="70" cy="68" r="36" fill="url(#goldCoinGrad)" stroke="#BD933A" strokeWidth="1.5" />
          <circle cx="70" cy="68" r="31.5" stroke="#F8E7B6" strokeOpacity="0.45" strokeWidth="1.2" />
          <path
            d="M54 68.5L64.5 79L87 56.5"
            stroke="#00B156"
            strokeWidth="7.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
}

export function SendMoneyTileIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <line x1="7" y1="15" x2="13" y2="15" stroke="#00B156" strokeWidth="2" strokeLinecap="round" />
      <line x1="5" y1="20" x2="12" y2="20" stroke="#00B156" strokeWidth="2" strokeLinecap="round" />
      <line x1="7" y1="25" x2="13" y2="25" stroke="#00B156" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M15 11.5L33 20L15 28.5L18.5 20L15 11.5Z"
        stroke="#1F262D"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line x1="18.5" y1="20" x2="32.5" y2="20" stroke="#1F262D" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function BillPaymentTileIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M13 8H27C28.1 8 29 8.9 29 10V15H25V31L22 29L19 31L16 29L13 31V8Z"
        stroke="#1F262D"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M25 10C25 8.9 25.9 8 27 8H29V15H25V10Z" stroke="#1F262D" strokeWidth="2" />
      <path
        d="M20.5 13L17.5 18.5H21L19.5 23L23.5 17H20L20.5 13Z"
        fill="#00B156"
      />
    </svg>
  );
}

export function LoadsPackagesTileIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect x="11" y="7" width="15" height="26" rx="2.5" stroke="#1F262D" strokeWidth="2" />
      <path d="M16 10H21" stroke="#1F262D" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M24 15L30.5 18.5V25.5L24 29L17.5 25.5V18.5L24 15Z"
        fill="#E6F9EE"
        stroke="#00B156"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M17.5 18.5L24 22L30.5 18.5M24 22V29" stroke="#00B156" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export function TermDepositTileIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 14C14 12 15.5 10 18 10C20.5 10 22 12 22 14L25 18C26.5 20.5 27 25 25 28C23.5 30 21 31 18 31C15 31 12.5 30 11 28C9 25 9.5 20.5 11 18L14 14Z"
        stroke="#1F262D"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <text x="18" y="25" textAnchor="middle" fill="#1F262D" fontSize="8" fontWeight="700" fontFamily="sans-serif">RS</text>
      <circle cx="27" cy="21" r="5" fill="#E6F9EE" stroke="#00B156" strokeWidth="2" />
      <rect x="23" y="27" width="8" height="3.5" rx="1.5" stroke="#1F262D" strokeWidth="1.7" />
    </svg>
  );
}

export function QuickCashTileIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect x="19" y="8" width="10" height="13" rx="2" fill="#E6F9EE" stroke="#00B156" strokeWidth="2" />
      <path
        d="M11 20H16L18 12.5C18.5 11.2 20 11.2 20.5 12.5V19H26.5C27.9 19 29 20.1 29 21.5V27.5C29 29.4 27.4 31 25.5 31H15C13 31 11 29.5 11 27V20Z"
        stroke="#1F262D"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function InsuranceTileIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 21C8 14.4 13.4 9 20 9C26.6 9 32 14.4 32 21H8Z"
        stroke="#1F262D"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M20 9V27.5C20 29.4 18.4 31 16.5 31C14.6 31 13.5 29.6 13.5 28.5" stroke="#1F262D" strokeWidth="2" strokeLinecap="round" />
      <path d="M14.5 21C14.5 16 17 11 20 9C23 11 25.5 16 25.5 21" stroke="#00B156" strokeWidth="1.6" />
    </svg>
  );
}

export function RewardsTileIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <circle cx="20" cy="22" r="10.5" fill="#E6F9EE" stroke="#00A859" strokeWidth="2.5" />
      <circle cx="20" cy="22" r="7.5" fill="#00A859" />
      <text x="20" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800" fontFamily="sans-serif">RS</text>
      <rect x="13" y="7" width="14" height="6" rx="2" fill="#F2C94C" />
      <text x="20" y="12" textAnchor="middle" fill="#1F262D" fontSize="5.5" fontWeight="800" fontFamily="sans-serif">WIN</text>
    </svg>
  );
}

export function VouchersTileIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 14C8 12.9 8.9 12 10 12H30C31.1 12 32 12.9 32 14V17.5C30.6 17.5 29.5 18.6 29.5 20C29.5 21.4 30.6 22.5 32 22.5V26C32 27.1 31.1 28 30 28H10C8.9 28 8 27.1 8 26V22.5C9.4 22.5 10.5 21.4 10.5 20C10.5 18.6 9.4 17.5 8 17.5V14Z"
        stroke="#1F262D"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line x1="22" y1="13" x2="22" y2="27" stroke="#1F262D" strokeWidth="1.6" strokeDasharray="2.5 2.5" />
      <line x1="13" y1="18" x2="18.5" y2="18" stroke="#00B156" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="13" y1="22" x2="17" y2="22" stroke="#00B156" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function SeeAllTileIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      {[12, 20, 28].map((cy, rowIdx) =>
        [12, 20, 28].map((cx, colIdx) => (
          <circle
            key={`${rowIdx}-${colIdx}`}
            cx={cx}
            cy={cy}
            r="2.4"
            stroke={colIdx === 2 ? '#00B156' : '#1F262D'}
            strokeWidth="1.8"
          />
        ))
      )}
    </svg>
  );
}

export function RaastMethodIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path d="M9 17L20 10L31 17H9Z" fill="#008F4C" />
      <rect x="11" y="17" width="18" height="12" fill="#00A859" />
      <rect x="14" y="20" width="3" height="6" rx="0.5" fill="#FFFFFF" />
      <rect x="18.5" y="20" width="3" height="6" rx="0.5" fill="#FFFFFF" />
      <rect x="23" y="20" width="3" height="6" rx="0.5" fill="#FFFFFF" />
      <path d="M8 31C14 29 26 29 32 31" stroke="#00A859" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export const PAKISTAN_BANKS: InstitutionInfo[] = [
  { name: 'Meezan Bank', type: 'bank', logoText: 'MB', logoBg: '#EAF3EF', logoColor: '#0A6337' },
  { name: 'Habib Bank Limited (HBL)', type: 'bank', logoText: 'HBL', logoBg: '#EBF3FB', logoColor: '#0066B3' },
  { name: 'United Bank Limited (UBL)', type: 'bank', logoText: 'UBL', logoBg: '#EAF2F8', logoColor: '#004C97' },
  { name: 'Bank Alfalah', type: 'bank', logoText: 'BA', logoBg: '#FDF2F2', logoColor: '#E31B23' },
  { name: 'Allied Bank Limited', type: 'bank', logoText: 'ABL', logoBg: '#FFF8EB', logoColor: '#F58220' },
  { name: 'Faysal Bank Limited', type: 'bank', logoText: 'FBL', logoBg: '#EAEFF8', logoColor: '#002B49' },
  { name: 'Standard Chartered Bank', type: 'bank', logoText: 'SCB', logoBg: '#FDF2F2', logoColor: '#0072CE' },
  { name: 'MCB Bank Limited', type: 'bank', logoText: 'MCB', logoBg: '#EAF3EF', logoColor: '#00833D' },
  { name: 'National Bank of Pakistan (NBP)', type: 'bank', logoText: 'NBP', logoBg: '#EAF3EF', logoColor: '#006838' },
  { name: 'Bank Al Habib', type: 'bank', logoText: 'BAH', logoBg: '#FFF9E6', logoColor: '#006535' },
  { name: 'Askari Commercial Bank', type: 'bank', logoText: 'AKBL', logoBg: '#EBF4F8', logoColor: '#00539F' },
  { name: 'Bank Islami Pakistan', type: 'bank', logoText: 'BIP', logoBg: '#EAF3EF', logoColor: '#0C6E3D' },
  { name: 'Dubai Islamic Bank', type: 'bank', logoText: 'DIB', logoBg: '#EAF3EF', logoColor: '#007A3D' },
  { name: 'Soneri Bank Limited', type: 'bank', logoText: 'SBL', logoBg: '#F5F5F5', logoColor: '#333333' },
  { name: 'Sindh Bank', type: 'bank', logoText: 'SB', logoBg: '#EBF3F9', logoColor: '#004A8F' },
  { name: 'Samba Bank', type: 'bank', logoText: 'SAMBA', logoBg: '#EAF0F8', logoColor: '#003366' },
  { name: 'Silk Bank', type: 'bank', logoText: 'SILK', logoBg: '#FDF2F2', logoColor: '#ED1C24' },
  { name: 'U Microfinance Bank', type: 'bank', logoText: 'UB', logoBg: '#EBF5F9', logoColor: '#00A3E0' },
  { name: 'First Women Bank', type: 'bank', logoText: 'FWB', logoBg: '#FDF2F6', logoColor: '#C2185B' },
  { name: 'JS Bank Zindigi', type: 'bank', logoText: 'JS', logoBg: '#FFF9E6', logoColor: '#FFB81C' },
  { name: 'Khushhali Microfinance Bank', type: 'bank', logoText: 'KMB', logoBg: '#EAF5EF', logoColor: '#009688' },
  { name: 'Apna Microfinance Bank', type: 'bank', logoText: 'AMB', logoBg: '#EAF3EF', logoColor: '#4CAF50' },
  { name: 'ABHI Microfinance Bank', type: 'bank', logoText: 'ABHI', logoBg: '#EAF3EF', logoColor: '#111827' },
  { name: 'Alfa Pay', type: 'bank', logoText: 'Alfa', logoBg: '#FDF2F2', logoColor: '#E31B23' },
  { name: 'Digitt', type: 'bank', logoText: 'Digitt', logoBg: '#E6F9EE', logoColor: '#00A859' },
  { name: 'FirstPay', type: 'bank', logoText: '1stPay', logoBg: '#1F242C', logoColor: '#F2C94C' },
  { name: 'HBL Konnect', type: 'bank', logoText: 'Konnect', logoBg: '#EAF3EF', logoColor: '#00A859' },
  { name: 'Bank of Punjab (BOP)', type: 'bank', logoText: 'BOP', logoBg: '#EAF3EF', logoColor: '#006633' },
  { name: 'Bank of Khyber', type: 'bank', logoText: 'BOK', logoBg: '#EBF3FB', logoColor: '#003366' },
  { name: 'Burj Bank Limited', type: 'bank', logoText: 'BURJ', logoBg: '#FFF8E1', logoColor: '#F57F17' },
  { name: 'CDNS', type: 'bank', logoText: 'CDNS', logoBg: '#EAF5EF', logoColor: '#2E7D32' },
  { name: 'Citi Bank', type: 'bank', logoText: 'CITI', logoBg: '#E3F2FD', logoColor: '#1565C0' },
  { name: 'Halan Microfinance Bank', type: 'bank', logoText: 'Halan', logoBg: '#E8F5E9', logoColor: '#388E3C' },
  { name: 'Hubpay', type: 'bank', logoText: 'Hub', logoBg: '#EFEBE9', logoColor: '#4E342E' },
  { name: 'HugoBank Limited', type: 'bank', logoText: 'Hugo', logoBg: '#EDE7F6', logoColor: '#512DA8' },
  { name: 'ICBC', type: 'bank', logoText: 'ICBC', logoBg: '#FFEBEE', logoColor: '#C62828' },
  { name: 'KASB Bank', type: 'bank', logoText: 'KASB', logoBg: '#E8F5E9', logoColor: '#2E7D32' },
  { name: 'LOLC Microfinance Bank', type: 'bank', logoText: 'LOLC', logoBg: '#E3F2FD', logoColor: '#1976D2' },
  { name: 'MCB Islamic Bank', type: 'bank', logoText: 'MCBI', logoBg: '#E8F5E9', logoColor: '#388E3C' },
  { name: 'Mashreq Bank Pakistan', type: 'bank', logoText: 'Mash', logoBg: '#FFF3E0', logoColor: '#EF6C00' },
  { name: 'Mobilink Microfinance Bank', type: 'bank', logoText: 'MMBL', logoBg: '#FFEBEE', logoColor: '#D32F2F' },
  { name: 'NIB Bank', type: 'bank', logoText: 'NIB', logoBg: '#FFF3E0', logoColor: '#E65100' },
  { name: 'NRSP Bank Fori Cash', type: 'bank', logoText: 'NRSP', logoBg: '#F1F8E9', logoColor: '#558B2F' },
  { name: 'OneZapp', type: 'bank', logoText: '1Z', logoBg: '#FFFDE7', logoColor: '#FBC02D' },
  { name: 'Punjab Provincial Cooperative Bank', type: 'bank', logoText: 'PPCBL', logoBg: '#E8F5E9', logoColor: '#2E7D32' },
  { name: 'Raqami Islamic Digital Bank', type: 'bank', logoText: 'Raq', logoBg: '#EDE7F6', logoColor: '#5E35B1' },
  { name: 'YAP', type: 'bank', logoText: 'YAP', logoBg: '#EDE7F6', logoColor: '#7C4DFF' },
  { name: 'ZTBL', type: 'bank', logoText: 'ZTBL', logoBg: '#FFFDE7', logoColor: '#F57F17' },
];

export const PAKISTAN_WALLETS: InstitutionInfo[] = [
  { name: 'Easypaisa', type: 'easypaisa', imageUrl: '/assets/aistudio/Refined_Charcoal_and_Green_E-Mark_4a68c0fa.webp' },
  { name: 'JazzCash', type: 'wallet', logoText: 'JC', logoBg: '#FFF9E6', logoColor: '#FFCC00' },
  { name: 'NayaPay', type: 'wallet', logoText: 'NP', logoBg: '#FFF0EC', logoColor: '#FF5722' },
  { name: 'SadaPay', type: 'wallet', logoText: 'SP', logoBg: '#E8F8F9', logoColor: '#00BCD4' },
  { name: 'OPay', type: 'wallet', logoText: 'OPay', logoBg: '#E6F9EE', logoColor: '#00A859' },
  { name: 'Upaisa', type: 'wallet', logoText: 'Up', logoBg: '#FFF3E0', logoColor: '#FF9800' },
  { name: 'Paymax', type: 'wallet', logoText: 'Max', logoBg: '#E8F8F0', logoColor: '#4CAF50' },
  { name: 'Payvav', type: 'wallet', logoText: 'Pwv', logoBg: '#FDF2F2', logoColor: '#D32F2F' },
  { name: 'Rupin', type: 'wallet', logoText: 'Rup', logoBg: '#F4F5F7', logoColor: '#111827' },
  { name: 'SimSim', type: 'wallet', logoText: 'Sim', logoBg: '#FDF2F2', logoColor: '#C62828' },
  { name: 'KEENU', type: 'wallet', logoText: 'Keenu', logoBg: '#1F242C', logoColor: '#FFFFFF' },
  { name: 'OneZapp', type: 'wallet', logoText: '1Z', logoBg: '#FFFDE7', logoColor: '#FBC02D' },
];

export function InstitutionLogo({
  institution,
  className = 'w-8 h-8',
}: {
  institution?: InstitutionInfo;
  className?: string;
}) {
  if (!institution) {
    return <PayPakLogoMark className={className} />;
  }
  if (institution.imageUrl) {
    return (
      <img
        src={institution.imageUrl}
        alt={institution.name}
        className={`${className} object-contain rounded-full`}
      />
    );
  }
  return (
    <div
      className={`${className} rounded-full flex items-center justify-center text-xs font-bold shrink-0 shadow-sm`}
      style={{
        backgroundColor: institution.logoBg || '#EAEFF8',
        color: institution.logoColor || '#00A859',
      }}
    >
      {institution.logoText || institution.name.slice(0, 2).toUpperCase()}
    </div>
  );
}

