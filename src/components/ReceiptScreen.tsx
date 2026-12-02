import React, { useState } from 'react';
import { Share2, Download, Check } from 'lucide-react';
import { PayPakLogoMark, SuccessMedallion, InstitutionLogo } from './PayPakIcons';
import { TransactionRecord } from '../types/wallet';

interface ReceiptScreenProps {
  transaction: TransactionRecord;
  onBackToHome: () => void;
}

export function ReceiptScreen({ transaction, onBackToHome }: ReceiptScreenProps) {
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const formattedAmount = transaction.amount.toLocaleString('en-PK', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const formattedFee = transaction.fee.toLocaleString('en-PK', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const formattedTotal = (transaction.amount + transaction.fee).toLocaleString('en-PK', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2200);
  };

  const handleShare = async () => {
    const receiptText = [
      'PayPak Wallet — Transaction Receipt (Demo)',
      `Transaction ID: #${transaction.transactionId}`,
      `Date & Time: ${transaction.dateTime}`,
      `Funding Source: ${transaction.fundingSource}`,
      `Sent to: ${transaction.receiverName} (${transaction.receiverAccount})`,
      `Sent by: ${transaction.senderName} (${transaction.senderAccount})`,
      `Amount: Rs. ${formattedAmount}`,
      `Fee: Rs. ${formattedFee}`,
      `Total Amount: Rs. ${formattedTotal}`,
    ].join('\n');

    try {
      if (navigator.share) {
        await navigator.share({
          title: `PayPak Receipt #${transaction.transactionId}`,
          text: receiptText,
        });
        return;
      }
      await navigator.clipboard.writeText(receiptText);
      showToast('Receipt details copied');
    } catch {
      showToast('Receipt details copied');
    }
  };

  const handleDownload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 760;
    canvas.height = 1040;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background
    ctx.fillStyle = '#E6F7EC';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Card
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(44, 44, 672, 952, 24);
    ctx.fill();

    // Check circle
    ctx.fillStyle = '#DFBA63';
    ctx.beginPath();
    ctx.arc(380, 128, 46, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#00A859';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(358, 128);
    ctx.lineTo(374, 144);
    ctx.lineTo(404, 112);
    ctx.stroke();

    ctx.fillStyle = '#1A1F24';
    ctx.font = 'bold 30px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Transaction Successful', 380, 212);

    ctx.fillStyle = '#5A6470';
    ctx.font = '20px sans-serif';
    ctx.fillText('Money has been sent', 380, 246);

    const drawRow = (y: number, label: string, val: string, bold = false) => {
      ctx.textAlign = 'left';
      ctx.fillStyle = bold ? '#1A1F24' : '#3B444E';
      ctx.font = bold ? 'bold 22px sans-serif' : '20px sans-serif';
      ctx.fillText(label, 84, y);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#1A1F24';
      ctx.font = bold ? 'bold 22px sans-serif' : '500 20px sans-serif';
      ctx.fillText(val, 676, y);
    };

    const drawDivider = (y: number) => {
      ctx.strokeStyle = '#ECEFF2';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(84, y);
      ctx.lineTo(676, y);
      ctx.stroke();
    };

    drawDivider(280);
    drawRow(325, 'Transaction ID', `#${transaction.transactionId}`);
    drawRow(370, 'Date & Time', transaction.dateTime);
    drawRow(415, 'Funding Source', transaction.fundingSource);
    drawDivider(448);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#1A1F24';
    ctx.font = 'bold 21px sans-serif';
    ctx.fillText('Sent to', 84, 490);
    drawRow(534, 'Name', transaction.receiverName);
    drawRow(578, 'Account Number', transaction.receiverAccount);
    drawDivider(612);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#1A1F24';
    ctx.font = 'bold 21px sans-serif';
    ctx.fillText('Sent by', 84, 654);
    drawRow(698, 'Name', transaction.senderName);
    drawRow(742, 'Account Number', transaction.senderAccount);
    drawDivider(776);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#1A1F24';
    ctx.font = 'bold 21px sans-serif';
    ctx.fillText('Charges', 84, 818);
    drawRow(862, 'Amount', `Rs. ${formattedAmount}`);
    drawRow(904, 'Fee', `Rs. ${formattedFee}`);
    drawDivider(932);
    drawRow(972, 'Total Amount', `Rs. ${formattedTotal}`, true);

    const link = document.createElement('a');
    link.download = `PayPak-Receipt-${transaction.transactionId}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast('Receipt saved as PNG');
  };

  return (
    <div className="relative flex flex-col h-full bg-[#E5F6EB] text-[#1A1F24]">
      {/* Single-Screen Receipt Card Container */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-3 pb-3 flex flex-col justify-center">
        <div className="bg-white rounded-2xl shadow-sm px-4 pt-4 pb-3.5">
          {/* Top Medallion + Header */}
          <div className="flex flex-col items-center text-center">
            <SuccessMedallion className="w-16 h-16" />
            <h1 className="mt-1.5 text-[19px] font-bold text-[#1A1F24] tracking-tight">
              Transaction Successful
            </h1>
            <p className="mt-0.5 text-[13px] text-[#5A6470]">Money has been sent</p>
          </div>

          <hr className="my-2.5 border-[#ECEFF2]" />

          {/* Meta Rows */}
          <div className="space-y-1.5 text-[13px]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#3B444E]">Transaction ID</span>
              <span className="font-medium text-[#1A1F24] font-mono text-[12.5px] tabular-nums">
                #{transaction.transactionId}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#3B444E]">Date &amp; Time</span>
              <span className="font-medium text-[#1A1F24] tabular-nums text-right">
                {transaction.dateTime}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#3B444E]">Funding Source</span>
              <span className="font-medium text-[#1A1F24] text-right">
                {transaction.fundingSource}
              </span>
            </div>
          </div>

          <hr className="my-2.5 border-[#ECEFF2]" />

          {/* Sent to */}
          <div>
            <h2 className="text-[13px] font-bold text-[#1A1F24] mb-1.5">Sent to</h2>
            <div className="space-y-1.5 text-[13px]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#3B444E]">Name</span>
                <span className="font-medium text-[#1A1F24] text-right">
                  {transaction.receiverName}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#3B444E]">Account Number</span>
                <span className="font-medium text-[#1A1F24] tabular-nums text-right">
                  {transaction.receiverAccount}
                </span>
              </div>
            </div>
          </div>

          <hr className="my-2.5 border-[#ECEFF2]" />

          {/* Sent by */}
          <div>
            <h2 className="text-[13px] font-bold text-[#1A1F24] mb-1.5">Sent by</h2>
            <div className="space-y-1.5 text-[13px]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#3B444E]">Name</span>
                <span className="font-medium text-[#1A1F24] text-right">
                  {transaction.senderName}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#3B444E]">Account Number</span>
                <span className="font-medium text-[#1A1F24] tabular-nums text-right">
                  {transaction.senderAccount}
                </span>
              </div>
            </div>
          </div>

          <hr className="my-2.5 border-[#ECEFF2]" />

          {/* Charges */}
          <div>
            <h2 className="text-[13px] font-bold text-[#1A1F24] mb-1.5">Charges</h2>
            <div className="space-y-1.5 text-[13px]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#3B444E]">Amount</span>
                <span className="font-medium text-[#1A1F24] tabular-nums">
                  Rs. {formattedAmount}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#3B444E]">Fee</span>
                <span className="font-medium text-[#1A1F24] tabular-nums">
                  Rs. {formattedFee}
                </span>
              </div>
              {transaction.message && (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#3B444E]">Note</span>
                  <span className="font-medium text-[#1A1F24] text-right truncate max-w-[180px]">
                    {transaction.message}
                  </span>
                </div>
              )}
            </div>
          </div>

          <hr className="my-2.5 border-[#ECEFF2]" />

          {/* Total */}
          <div className="flex items-center justify-between">
            <span className="text-[15px] font-bold text-[#1A1F24]">Total Amount</span>
            <span className="text-[15px] font-bold text-[#1A1F24] tabular-nums">
              Rs. {formattedTotal}
            </span>
          </div>

          <hr className="my-2.5 border-[#ECEFF2]" />

          {/* Brand Footer */}
          <div className="flex flex-col items-center justify-center gap-0.5">
            <div className="flex items-center gap-2">
              <span className="text-[12px] font-medium text-[#5A6470]">Paid via</span>
              <div className="flex items-center gap-1.5">
                <InstitutionLogo institution={transaction.institution} className="w-4 h-4" />
                <span className="text-[13px] font-extrabold tracking-tight text-[#1A1F24]">
                  {transaction.institution?.name || 'Easypaisa'} <span className="text-[#00A859] font-semibold">wallet</span>
                </span>
              </div>
            </div>
            <span className="text-[10px] text-slate-400">Demo Prototype Receipt</span>
          </div>
        </div>
      </div>

      {/* Toast Feedback */}
      {toastMsg && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 bg-[#1A1F24] text-white text-xs font-medium px-4 py-2 rounded-full shadow-lg flex items-center gap-1.5 whitespace-nowrap">
          <Check className="w-3.5 h-3.5 text-[#00C46A]" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Bottom Bar */}
      <div className="bg-white px-5 pt-3.5 pb-6 border-t border-[#E6E9ED] flex items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={onBackToHome}
          className="flex-1 h-[48px] rounded-full border-[1.5px] border-[#00A859] bg-white hover:bg-[#F2FAF5] text-[#1A1F24] text-[15px] font-semibold transition-colors"
        >
          Back to Home
        </button>

        <button
          type="button"
          onClick={handleShare}
          aria-label="Share receipt"
          className="w-[48px] h-[48px] rounded-full border-[1.5px] border-[#00A859] bg-white hover:bg-[#F2FAF5] text-[#1A1F24] flex items-center justify-center shrink-0 transition-colors"
        >
          <Share2 className="w-5 h-5 stroke-[1.8]" />
        </button>

        <button
          type="button"
          onClick={handleDownload}
          aria-label="Download receipt"
          className="w-[48px] h-[48px] rounded-full border-[1.5px] border-[#00A859] bg-white hover:bg-[#F2FAF5] text-[#1A1F24] flex items-center justify-center shrink-0 transition-colors"
        >
          <Download className="w-5 h-5 stroke-[1.8]" />
        </button>
      </div>
    </div>
  );
}
