import React from 'react';
import { Landmark, Wallet, IdCard } from 'lucide-react';
import { PayPakLogoMark, RaastMethodIcon } from './PayPakIcons';
import { TransferMethod } from '../types/wallet';

interface SendMoneySheetProps {
  open: boolean;
  onClose: () => void;
  onSelectMethod: (method: TransferMethod) => void;
}

export function SendMoneySheet({ open, onClose, onSelectMethod }: SendMoneySheetProps) {
  if (!open) return null;

  const methods: { id: TransferMethod; label: string; icon: React.ReactNode }[] = [
    {
      id: 'paypak',
      label: 'Easypaisa',
      icon: (
        <img
          src="/assets/aistudio/Refined_Charcoal_and_Green_E-Mark_4a68c0fa.webp"
          alt="Easypaisa"
          className="w-10 h-10 object-contain rounded-full shadow-sm"
        />
      ),
    },
    {
      id: 'bank',
      label: 'Bank',
      icon: <Landmark className="w-8 h-8 text-[#1F262D] stroke-[1.7]" />,
    },
    {
      id: 'wallet',
      label: 'Wallet',
      icon: <Wallet className="w-8 h-8 text-[#1F262D] stroke-[1.7]" />,
    },
    {
      id: 'raast',
      label: 'Raast',
      icon: <RaastMethodIcon className="w-9 h-9" />,
    },
    {
      id: 'cnic',
      label: 'CNIC',
      icon: <IdCard className="w-8 h-8 text-[#1F262D] stroke-[1.7]" />,
    },
  ];

  return (
    <div
      className="absolute inset-0 z-40 bg-black/50 backdrop-blur-[1px] flex items-end"
      onClick={onClose}
    >
      <div
        className="w-full bg-white rounded-t-[28px] px-5 pt-6 pb-8 shadow-2xl animate-[slideUp_0.2s_ease-out]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto -mt-2 mb-4" />
        <h2 className="text-[19px] font-bold text-[#1A1F24] text-center mb-6">
          Send Money
        </h2>

        <div className="grid grid-cols-2 gap-3.5">
          {methods.map((method) => (
            <button
              key={method.id}
              type="button"
              onClick={() => onSelectMethod(method.id)}
              className="bg-white rounded-[18px] py-5 px-3 border border-[#ECEFF3] shadow-[0_2px_10px_rgba(15,23,42,0.05)] hover:border-[#00A859]/50 active:scale-[0.98] transition-all flex flex-col items-center justify-center gap-2.5 min-h-[112px]"
            >
              <div className="flex items-center justify-center h-10">{method.icon}</div>
              <span className="text-[14px] font-semibold text-[#1E242B] whitespace-nowrap">
                {method.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
