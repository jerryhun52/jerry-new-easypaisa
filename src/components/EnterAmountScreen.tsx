import React, { useEffect, useState } from 'react';
import { ChevronLeft, RefreshCw, Delete, Check } from 'lucide-react';
import { InstitutionLogo } from './PayPakIcons';
import { InstitutionInfo } from '../types/wallet';

interface EnterAmountScreenProps {
  receiverName: string;
  receiverAccount: string;
  institution?: InstitutionInfo;
  balance: number;
  amountStr: string;
  message: string;
  onBack: () => void;
  onChangeAmount: (val: string) => void;
  onChangeMessage: (val: string) => void;
  onNext: () => void;
}

export function EnterAmountScreen({
  receiverName,
  receiverAccount,
  institution,
  balance,
  amountStr,
  message,
  onBack,
  onChangeAmount,
  onChangeMessage,
  onNext,
}: EnterAmountScreenProps) {
  const [showMessageInput, setShowMessageInput] = useState(message.length > 0);
  const [refreshing, setRefreshing] = useState(false);

  const numericAmount = parseFloat(amountStr || '0');
  const isOverBalance = numericAmount > balance;
  const isValid = !isNaN(numericAmount) && numericAmount > 0 && !isOverBalance;

  const appendChar = (char: string) => {
    if (char === '.') {
      if (amountStr.includes('.')) return;
      onChangeAmount(amountStr === '' ? '0.' : `${amountStr}.`);
      return;
    }
    if (amountStr === '0') {
      onChangeAmount(char);
      return;
    }
    if (amountStr.includes('.')) {
      const [, dec] = amountStr.split('.');
      if (dec && dec.length >= 2) return;
    }
    if (amountStr.replace('.', '').length >= 7) return;
    onChangeAmount(`${amountStr}${char}`);
  };

  const handleBackspace = () => {
    if (!amountStr) return;
    onChangeAmount(amountStr.slice(0, -1));
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === 'INPUT') return;
      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        appendChar(e.key);
      } else if (e.key === '.') {
        e.preventDefault();
        appendChar('.');
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      } else if (e.key === 'Enter' && isValid) {
        e.preventDefault();
        onNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const formattedBalance = balance.toLocaleString('en-PK', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div className="flex flex-col h-full bg-[#F5F7F8] text-[#1A1F24]">
      {/* Top Header Section */}
      <div className="bg-white px-4 pt-4 pb-4 border-b border-[#EBEEF2] shrink-0">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="w-10 h-10 rounded-xl border border-[#E5E9EC] flex items-center justify-center text-[#1A1F24] hover:bg-slate-50 active:scale-95 transition-all"
        >
          <ChevronLeft className="w-5 h-5 stroke-[2]" />
        </button>

        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-[26px] font-bold tracking-tight text-[#1A1F24]">
              Enter Amount
            </h1>
            <p className="text-[14px] text-[#3B444E] mt-1 truncate">
              <span className="text-[#5E6873]">Pay To: </span>
              <span className="font-medium text-[#1A1F24] tabular-nums">
                {receiverName ? `${receiverName} · ${receiverAccount}` : receiverAccount}
              </span>
            </p>
          </div>
          <div className="w-12 h-12 rounded-full border border-[#E5E9EC] bg-white flex items-center justify-center shrink-0">
            <InstitutionLogo institution={institution} className="w-8 h-8" />
          </div>
        </div>
      </div>

      {/* Amount Display & Controls */}
      <div className="flex-1 flex flex-col items-center justify-center px-5 py-4 min-h-0">
        <div className="flex items-baseline justify-center gap-1.5">
          <span className="text-[20px] font-bold text-[#1A1F24] -translate-y-4">Rs.</span>
          <span className="h-12 w-[2px] bg-[#00A859] animate-caret self-center" />
          <span
            className={`text-[54px] leading-none font-bold tabular-nums tracking-tight ${
              amountStr ? 'text-[#1A1F24]' : 'text-[#8C95A0]'
            }`}
          >
            {amountStr || '0'}
          </span>
        </div>

        <div className="mt-5 flex items-center gap-2 text-[14px]">
          <span className="font-medium text-[#2C333B]">My Balance:</span>
          <span className="font-bold text-[#00A859] tabular-nums">
            Rs. {formattedBalance}
          </span>
          <button
            type="button"
            aria-label="Refresh balance"
            onClick={() => {
              setRefreshing(true);
              setTimeout(() => setRefreshing(false), 500);
            }}
            className="p-1 text-[#1A1F24] hover:text-[#00A859]"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {isOverBalance && (
          <p className="mt-2 text-xs font-semibold text-red-600">
            Insufficient balance. Maximum available: Rs. {formattedBalance}
          </p>
        )}

        {/* Add a Message */}
        <div className="mt-5 w-full max-w-[270px]">
          {!showMessageInput ? (
            <button
              type="button"
              onClick={() => setShowMessageInput(true)}
              className="w-full py-2.5 px-4 rounded-xl bg-[#E8F5ED] text-[#355A44] text-[14px] font-semibold hover:bg-[#DCF0E4] transition-colors"
            >
              + Add a Message
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-white border border-[#D4E6DA] rounded-xl px-3 py-2">
              <input
                type="text"
                value={message}
                onChange={(e) => onChangeMessage(e.target.value)}
                placeholder="Write a note (optional)"
                maxLength={60}
                className="w-full text-sm text-[#1A1F24] placeholder-slate-400 focus:outline-none"
                autoFocus
              />
            </div>
          )}
        </div>

        {/* Next Button */}
        <div className="mt-6 w-full max-w-[320px]">
          <button
            type="button"
            disabled={!isValid}
            onClick={onNext}
            className={`w-full h-[50px] rounded-full font-semibold text-[15px] transition-all ${
              isValid
                ? 'bg-[#00A859] text-white hover:bg-[#00944E] active:scale-[0.98] shadow-sm'
                : 'bg-[#8E9399] text-white cursor-not-allowed'
            }`}
          >
            Next
          </button>
        </div>
      </div>

      {/* Tactile Numeric Keypad */}
      <div className="bg-[#1F2125] px-2.5 pt-3 pb-4 shrink-0 select-none">
        <div className="grid grid-cols-4 gap-2">
          {['1', '2', '3'].map((digit) => (
            <button
              key={digit}
              type="button"
              onClick={() => appendChar(digit)}
              className="h-12 rounded-full bg-[#35373C] hover:bg-[#44474D] active:bg-[#52565E] text-white text-[22px] font-normal flex items-center justify-center transition-colors"
            >
              {digit}
            </button>
          ))}
          <button
            type="button"
            aria-label="Dash"
            onClick={() => {}}
            className="h-12 rounded-full bg-[#2B3748] text-slate-300 text-lg flex items-center justify-center"
          >
            –
          </button>

          {['4', '5', '6'].map((digit) => (
            <button
              key={digit}
              type="button"
              onClick={() => appendChar(digit)}
              className="h-12 rounded-full bg-[#35373C] hover:bg-[#44474D] active:bg-[#52565E] text-white text-[22px] font-normal flex items-center justify-center transition-colors"
            >
              {digit}
            </button>
          ))}
          <button
            type="button"
            aria-label="Clear all"
            onClick={() => onChangeAmount('')}
            className="h-12 rounded-full bg-[#2B3748] hover:bg-[#364459] text-white text-xs font-semibold flex items-center justify-center"
          >
            CLR
          </button>

          {['7', '8', '9'].map((digit) => (
            <button
              key={digit}
              type="button"
              onClick={() => appendChar(digit)}
              className="h-12 rounded-full bg-[#35373C] hover:bg-[#44474D] active:bg-[#52565E] text-white text-[22px] font-normal flex items-center justify-center transition-colors"
            >
              {digit}
            </button>
          ))}
          <button
            type="button"
            aria-label="Backspace"
            onClick={handleBackspace}
            className="h-12 rounded-full bg-[#2B3748] hover:bg-[#364459] text-white flex items-center justify-center"
          >
            <Delete className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => appendChar('00')}
            className="h-12 rounded-full bg-[#2C2E33] hover:bg-[#3A3D44] text-white text-base font-medium flex items-center justify-center"
          >
            00
          </button>
          <button
            type="button"
            onClick={() => appendChar('0')}
            className="h-12 rounded-full bg-[#35373C] hover:bg-[#44474D] active:bg-[#52565E] text-white text-[22px] font-normal flex items-center justify-center transition-colors"
          >
            0
          </button>
          <button
            type="button"
            onClick={() => appendChar('.')}
            className="h-12 rounded-full bg-[#2C2E33] hover:bg-[#3A3D44] text-white text-[22px] font-bold flex items-center justify-center"
          >
            .
          </button>
          <button
            type="button"
            disabled={!isValid}
            onClick={onNext}
            aria-label="Confirm amount"
            className={`h-12 rounded-full flex items-center justify-center transition-colors ${
              isValid
                ? 'bg-[#00A859] hover:bg-[#00944E] text-white'
                : 'bg-[#2B3748] text-slate-500 cursor-not-allowed'
            }`}
          >
            <Check className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>
      </div>
    </div>
  );
}
