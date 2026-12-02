import React, { useEffect, useState } from 'react';
import { Share2, FileText, Check } from 'lucide-react';
import { PayPakLogoMark, InstitutionLogo } from './PayPakIcons';
import { TransactionRecord } from '../types/wallet';
import { playSuccessChime } from '../utils/soundEffects';

interface SuccessScreenProps {
  transaction: TransactionRecord;
  onBackToHome: () => void;
  onViewReceipt: () => void;
}

export function SuccessScreen({
  transaction,
  onBackToHome,
  onViewReceipt,
}: SuccessScreenProps) {
  const [copiedToast, setCopiedToast] = useState(false);
  const [phase, setPhase] = useState<'coin' | 'flipping' | 'done'>('coin');

  useEffect(() => {
    const flipTimer = setTimeout(() => {
      setPhase('flipping');
    }, 260);

    const doneTimer = setTimeout(() => {
      setPhase('done');
      playSuccessChime();
    }, 780);

    return () => {
      clearTimeout(flipTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  const formattedAmount = transaction.amount.toLocaleString('en-PK', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const handleShare = async () => {
    const shareText = `PayPak Wallet Receipt\nTransaction ID: #${transaction.transactionId}\nAmount: Rs. ${formattedAmount}\nSent To: ${transaction.receiverName} (${transaction.receiverAccount})\nDate: ${transaction.dateTime}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'PayPak Wallet Transaction',
          text: shareText,
        });
        return;
      }
      await navigator.clipboard.writeText(shareText);
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 2200);
    } catch {
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 2200);
    }
  };

  return (
    <div className="relative flex flex-col h-full overflow-hidden bg-gradient-to-b from-[#CCF5DE] via-[#ECFAF2] to-white text-[#1A1F24]">
      {/* Center Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-4 text-center min-h-0">
        {/* Focused Medallion Container above Amount */}
        <div className="relative w-52 h-44 flex items-center justify-center perspective-800 shrink-0">
          {/* Paper plane flying off right during flip */}
          {phase === 'flipping' && (
            <div className="absolute z-20 pointer-events-none animate-plane-exit">
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
                <path d="M2.5 11.5L21 4L14.5 20L11 13.5L2.5 11.5Z" fill="#00B156" />
              </svg>
            </div>
          )}

          {phase !== 'done' ? (
            <div
              className={`relative w-[112px] h-[112px] ${
                phase === 'flipping' ? 'animate-coin-flip-check' : ''
              }`}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Front Face (PayPak P Coin) */}
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 w-full h-full drop-shadow-[0_10px_20px_rgba(189,147,58,0.28)]"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <defs>
                  <radialGradient id="successCoinFront" cx="35%" cy="30%" r="72%">
                    <stop offset="0%" stopColor="#FAEBBC" />
                    <stop offset="55%" stopColor="#E1BD67" />
                    <stop offset="100%" stopColor="#BE9239" />
                  </radialGradient>
                </defs>
                <circle cx="50" cy="50" r="46" fill="url(#successCoinFront)" stroke="#B58932" strokeWidth="2.2" />
                <circle cx="50" cy="50" r="38.5" fill="none" stroke="#F8E7B6" strokeOpacity="0.6" strokeWidth="1.4" />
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

              {/* Back Face (Gold Checkmark) */}
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 w-full h-full drop-shadow-[0_10px_22px_rgba(189,147,58,0.3)]"
                style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
              >
                <circle cx="50" cy="50" r="46" fill="#E1BA5E" stroke="#B88B31" strokeWidth="1.8" />
                <path
                  d="M29 50.5L43.5 65L72 36.5"
                  stroke="#00B85C"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          ) : (
            <img
              src="/assets/aistudio/success_badge_transparent.png"
              alt="Transaction Successful"
              className="w-40 h-40 object-contain select-none animate-ticks-burst drop-shadow-[0_8px_18px_rgba(0,168,89,0.12)]"
              draggable={false}
            />
          )}
        </div>

        <div className="mt-2 text-[34px] font-bold tracking-tight text-[#1E242B] tabular-nums">
          Rs. {formattedAmount}
        </div>

        <div className="mt-1 text-[15px] font-medium text-[#5A6470]">
          Successfully Sent to
        </div>

        <div className="mt-6 w-16 h-16 rounded-full bg-white shadow-[0_2px_12px_rgba(15,23,42,0.06)] flex items-center justify-center shrink-0">
          <InstitutionLogo institution={transaction.institution} className="w-10 h-10" />
        </div>

        <div className="mt-3.5 text-[19px] font-bold text-[#1E242B]">
          {transaction.receiverName}
        </div>
        <div className="mt-1 text-[16px] font-normal text-[#3B444E] tabular-nums">
          {transaction.receiverAccount}
        </div>
      </div>

      {/* Copied Toast */}
      {copiedToast && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 bg-[#1A1F24] text-white text-xs font-medium px-4 py-2 rounded-full shadow-lg flex items-center gap-1.5 whitespace-nowrap">
          <Check className="w-3.5 h-3.5 text-[#00C46A]" />
          <span>Transaction summary copied</span>
        </div>
      )}

      {/* Bottom Action Row */}
      <div className="px-5 pb-6 pt-3 flex items-center gap-3 bg-white shrink-0">
        <button
          type="button"
          onClick={onBackToHome}
          className="flex-1 h-[48px] rounded-full border-[1.5px] border-[#00A859] bg-white hover:bg-[#F2FAF5] text-[#1E242B] text-[15px] font-semibold transition-colors"
        >
          Back to home
        </button>

        <button
          type="button"
          onClick={handleShare}
          aria-label="Share transaction"
          className="w-[48px] h-[48px] rounded-full border-[1.5px] border-[#00A859] bg-white hover:bg-[#F2FAF5] text-[#1E242B] flex items-center justify-center shrink-0 transition-colors"
        >
          <Share2 className="w-5 h-5 stroke-[1.75]" />
        </button>

        <button
          type="button"
          onClick={onViewReceipt}
          aria-label="View transaction details"
          title="View Detailed Transaction"
          className="w-[48px] h-[48px] rounded-full border-[1.5px] border-[#00A859] bg-white hover:bg-[#F2FAF5] text-[#1E242B] flex items-center justify-center shrink-0 transition-colors"
        >
          <FileText className="w-5 h-5 stroke-[1.75]" />
        </button>
      </div>
    </div>
  );
}
