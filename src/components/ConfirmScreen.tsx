import React, { useState } from 'react';
import { ChevronLeft, ChevronDown, CheckCircle2, Check } from 'lucide-react';
import { PayPakLogoMark, PayPakWalletCardGraphic, InstitutionLogo } from './PayPakIcons';
import { playSendStartSwoosh, unlockWalletAudio } from '../utils/soundEffects';
import { InstitutionInfo } from '../types/wallet';

interface ConfirmScreenProps {
  balance: number;
  receiverName: string;
  receiverAccount: string;
  institution?: InstitutionInfo;
  amount: number;
  fundingSource: string;
  message?: string;
  isAlreadyFavourite?: boolean;
  onBack: () => void;
  onChangeFundingSource: (source: string) => void;
  onConfirmSend: (saveAsFavourite: boolean) => void;
}

export function ConfirmScreen({
  balance,
  receiverName,
  receiverAccount,
  institution,
  amount,
  fundingSource,
  message,
  isAlreadyFavourite = false,
  onBack,
  onChangeFundingSource,
  onConfirmSend,
}: ConfirmScreenProps) {
  const [showSourceMenu, setShowSourceMenu] = useState(false);
  const [saveFavourite, setSaveFavourite] = useState(isAlreadyFavourite);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formattedBalance = balance.toLocaleString('en-PK', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const formattedAmount = amount.toLocaleString('en-PK', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const handleSendClick = () => {
    if (isSubmitting) return;
    unlockWalletAudio();
    playSendStartSwoosh();
    setIsSubmitting(true);
    setTimeout(() => {
      onConfirmSend(saveFavourite);
    }, 650);
  };

  return (
    <div className="relative flex flex-col h-full bg-[#F7F8FA] text-[#1A1F24]">
      {/* Header */}
      <div className="bg-white px-4 pt-3 pb-3 border-b border-[#ECEFF2] shrink-0">
        <button
          type="button"
          onClick={onBack}
          disabled={isSubmitting}
          aria-label="Go back"
          className="w-9 h-9 rounded-xl border border-[#E5E9EC] flex items-center justify-center text-[#1A1F24] hover:bg-slate-50 active:scale-95 transition-all"
        >
          <ChevronLeft className="w-5 h-5 stroke-[2]" />
        </button>

        <h1 className="mt-2.5 text-[23px] font-bold tracking-tight text-[#1A1F24]">
          Confirm Transaction
        </h1>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-3.5 space-y-3.5 flex flex-col justify-between">
        <div className="space-y-3">
          {/* Pay From */}
          <section className="relative">
            <h2 className="text-[13px] font-bold text-[#1A1F24] mb-1.5">Pay From</h2>
            <div className="bg-white rounded-2xl border border-[#E8ECF0] px-3.5 py-2.5 flex items-center justify-between shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
              <div className="flex items-center gap-3 min-w-0">
                <PayPakWalletCardGraphic className="w-10 h-8 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[13.5px] font-semibold text-[#1A1F24] truncate">
                    {fundingSource}
                  </div>
                  <div className="text-[13.5px] font-bold text-[#1A1F24] tabular-nums">
                    Balance: Rs. {formattedBalance}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowSourceMenu((v) => !v)}
                className="flex items-center gap-1 text-[13.5px] font-semibold text-[#00A859] shrink-0 ml-2"
              >
                <span>Change</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {showSourceMenu && (
              <div className="mt-1.5 bg-white rounded-xl border border-slate-200 shadow-lg overflow-hidden">
                {['PayPak Wallet', 'PayPak Account'].map((src) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => {
                      onChangeFundingSource(src);
                      setShowSourceMenu(false);
                    }}
                    className={`w-full px-4 py-2 text-left text-sm font-medium hover:bg-[#F2FAF5] ${
                      fundingSource === src ? 'text-[#00A859] font-semibold' : 'text-[#1A1F24]'
                    }`}
                  >
                    {src}
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* Pay To */}
          <section>
            <h2 className="text-[13px] font-bold text-[#1A1F24] mb-1.5">Pay To</h2>
            <div className="bg-white rounded-2xl border border-[#E8ECF0] px-3.5 py-3 flex items-center justify-between shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-full border border-[#E5E9EC] bg-white flex items-center justify-center shrink-0">
                  <InstitutionLogo institution={institution} className="w-7 h-7" />
                </div>
                <div className="min-w-0">
                  <div className="text-[15px] font-bold text-[#1A1F24] truncate">
                    {receiverName}
                  </div>
                  <div className="text-[13px] font-medium text-[#3B444E] tabular-nums">
                    Account Number-{receiverAccount}
                  </div>
                </div>
              </div>

              <CheckCircle2 className="w-5 h-5 text-[#00A859] shrink-0 ml-2 stroke-[1.8]" />
            </div>
          </section>

          {/* Payment Summary */}
          <section>
            <h2 className="text-[13px] font-bold text-[#1A1F24] mb-1.5">Payment Summary</h2>
            <div className="bg-white rounded-2xl border border-[#E8ECF0] px-3.5 py-3 space-y-2.5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
              <div className="flex items-center justify-between text-[14px]">
                <span className="text-[#232A31]">Transfer Amount</span>
                <span className="font-medium text-[#1A1F24] tabular-nums">
                  Rs. {formattedAmount}
                </span>
              </div>

              <div className="flex items-center justify-between text-[14px]">
                <span className="text-[#232A31]">Fee (including tax)</span>
                <span className="font-medium text-[#1A1F24]">Free</span>
              </div>

              {message && (
                <div className="flex items-center justify-between text-[13px]">
                  <span className="text-[#5E6873]">Message</span>
                  <span className="font-medium text-[#1A1F24] truncate max-w-[180px]">{message}</span>
                </div>
              )}

              <div className="border-t border-[#ECEFF2] pt-2.5 flex items-center justify-between">
                <span className="text-[16px] font-bold text-[#1A1F24]">Total Amount</span>
                <span className="text-[16px] font-bold text-[#1A1F24] tabular-nums">
                  Rs. {formattedAmount}
                </span>
              </div>
            </div>
          </section>

          {/* Favourite Contact Card */}
          <button
            type="button"
            onClick={() => setSaveFavourite((v) => !v)}
            className="w-full bg-white rounded-2xl border border-[#E8ECF0] px-3.5 py-2.5 flex items-center gap-3 text-left shadow-[0_1px_3px_rgba(15,23,42,0.03)] hover:border-[#00A859]/40 transition-colors"
          >
            <div
              className={`w-5 h-5 rounded-md border-[1.8px] flex items-center justify-center shrink-0 transition-colors ${
                saveFavourite
                  ? 'bg-[#00A859] border-[#00A859] text-white'
                  : 'border-[#00A859] bg-white'
              }`}
            >
              {saveFavourite && <Check className="w-3.5 h-3.5 stroke-[3]" />}
            </div>
            <div className="min-w-0">
              <div className="text-[13.5px] font-bold text-[#1A1F24]">Favourite Contact</div>
              <div className="text-[11.5px] text-[#5E6873]">
                Favourite this recipient for quicker payments.
              </div>
            </div>
          </button>
        </div>

        {/* Send Now CTA */}
        <div className="pt-1 pb-1 shrink-0">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleSendClick}
            className="w-full h-[48px] rounded-full bg-[#00B156] hover:bg-[#00994A] active:scale-[0.98] text-white text-[15px] font-bold shadow-sm transition-all disabled:opacity-80"
          >
            Send Now
          </button>
        </div>
      </div>

      {/* Loading, please wait overlay (matches video transition) */}
      {isSubmitting && (
        <div className="absolute inset-0 z-40 bg-black/25 flex items-center justify-center px-6">
          <div className="bg-white rounded-2xl px-6 py-4 shadow-xl flex items-center gap-3.5 min-w-[230px]">
            <div className="w-7 h-7 rounded-full border-[2.5px] border-[#00A859]/25 border-t-[#00A859] animate-spin shrink-0" />
            <span className="text-[14px] font-medium text-[#3B444E]">
              Loading, please wait...
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
