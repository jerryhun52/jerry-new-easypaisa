import React, { useState } from 'react';
import {
  ChevronLeft,
  Search,
  User,
  CreditCard,
  X,
  ArrowRight,
  UserRound,
  ChevronRight,
} from 'lucide-react';
import {
  AccountInputMode,
  ContactFavourite,
  InstitutionInfo,
  TransactionRecord,
  TransferMethod,
} from '../types/wallet';
import { InstitutionLogo, PAKISTAN_BANKS, PAKISTAN_WALLETS } from './PayPakIcons';

interface TransferScreenProps {
  method: TransferMethod;
  inputMode: AccountInputMode;
  receiverAccount: string;
  receiverName: string;
  institution?: InstitutionInfo;
  favourites: ContactFavourite[];
  transactions: TransactionRecord[];
  onBack: () => void;
  onChangeInputMode: (mode: AccountInputMode) => void;
  onChangeReceiverAccount: (val: string) => void;
  onChangeReceiverName: (val: string) => void;
  onSelectInstitution: (inst: InstitutionInfo) => void;
  onSelectFavourite: (contact: ContactFavourite) => void;
  onProceed: () => void;
  onViewReceipt: (tx: TransactionRecord) => void;
}

const METHOD_TITLES: Record<TransferMethod, string> = {
  paypak: 'Easypaisa Transfer',
  bank: 'Bank Transfer',
  wallet: 'Wallet Transfer',
  raast: 'Raast Transfer',
  cnic: 'CNIC Transfer',
};

export function TransferScreen({
  method,
  inputMode,
  receiverAccount,
  receiverName,
  institution,
  favourites,
  transactions,
  onBack,
  onChangeInputMode,
  onChangeReceiverAccount,
  onChangeReceiverName,
  onSelectInstitution,
  onSelectFavourite,
  onProceed,
  onViewReceipt,
}: TransferScreenProps) {
  const [activeTab, setActiveTab] = useState<'send' | 'history'>('send');
  const [showHelp, setShowHelp] = useState(false);
  const [showAllFavs, setShowAllFavs] = useState(false);
  const [pickerSearch, setPickerSearch] = useState('');

  const isBankOrWallet = method === 'bank' || method === 'wallet';
  const needsInstitutionSelection = isBankOrWallet && !institution;

  const institutionsList = method === 'bank' ? PAKISTAN_BANKS : PAKISTAN_WALLETS;
  const filteredInstitutions = institutionsList.filter((inst) =>
    inst.name.toLowerCase().includes(pickerSearch.toLowerCase())
  );

  // Receiver name and account number are optional per user request ("vo optionial ho us ke bager b next page p ja sakaty hain")
  const canProceed = true;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onProceed();
  };

  return (
    <div className="relative flex flex-col h-full bg-white text-[#1A1F24]">
      {/* Top Navigation */}
      <div className="px-4 pt-4 pb-2 flex items-center justify-between shrink-0">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="w-10 h-10 rounded-xl border border-[#E5E9EC] flex items-center justify-center text-[#1A1F24] hover:bg-slate-50 active:scale-95 transition-all"
        >
          <ChevronLeft className="w-5 h-5 stroke-[2]" />
        </button>

        <button
          type="button"
          onClick={() => setShowHelp(true)}
          className="px-3.5 h-10 rounded-xl border border-[#E5E9EC] text-[13px] font-semibold text-[#1A1F24] hover:bg-slate-50 transition-colors"
        >
          Help
        </button>
      </div>

      {/* Page Title */}
      <div className="px-4 pt-2 pb-2 shrink-0">
        <h1 className="text-[25px] font-bold tracking-tight text-[#1A1F24]">
          {METHOD_TITLES[method]}
        </h1>
      </div>

      {/* Send Money / History Tabs */}
      <div className="grid grid-cols-2 border-b border-[#E5E9EC] shrink-0">
        <button
          type="button"
          onClick={() => setActiveTab('send')}
          className={`py-3 text-[15px] font-semibold text-center border-b-[2.5px] transition-colors ${
            activeTab === 'send'
              ? 'border-[#00A859] text-[#1A1F24]'
              : 'border-transparent text-[#5E6873]'
          }`}
        >
          Send Money
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('history')}
          className={`py-3 text-[15px] font-semibold text-center border-b-[2.5px] transition-colors ${
            activeTab === 'history'
              ? 'border-[#00A859] text-[#1A1F24]'
              : 'border-transparent text-[#5E6873]'
          }`}
        >
          History
        </button>
      </div>

      {activeTab === 'send' ? (
        needsInstitutionSelection ? (
          /* Bank or Wallet Picker List View */
          <div className="flex-1 overflow-y-auto px-4 pt-3 pb-8 flex flex-col min-h-0">
            <div className="mb-3">
              <div className="flex items-center gap-3 px-4 h-[46px] rounded-full border border-[#DCE1E7] bg-white focus-within:border-[#00A859] shadow-sm">
                <Search className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="text"
                  value={pickerSearch}
                  onChange={(e) => setPickerSearch(e.target.value)}
                  placeholder={method === 'bank' ? 'Search Bank by Name' : 'Search Wallet by Name'}
                  className="w-full bg-transparent text-[14px] text-[#1A1F24] placeholder-slate-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="divide-y divide-slate-100 flex-1 overflow-y-auto">
              {filteredInstitutions.map((inst) => (
                <button
                  key={inst.name}
                  type="button"
                  onClick={() => onSelectInstitution(inst)}
                  className="w-full py-3 px-2 flex items-center justify-between text-left hover:bg-slate-50 rounded-xl transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <InstitutionLogo institution={inst} className="w-10 h-10" />
                    <span className="text-[15px] font-semibold text-[#1A1F24] group-hover:text-[#00A859] transition-colors truncate">
                      {inst.name}
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 shrink-0 ml-2" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Transfer Account Input Form */
          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-4 pt-4 pb-8 flex flex-col min-h-0">
            {/* Selected Institution Banner if Bank/Wallet */}
            {institution && (
              <div className="mb-4 p-3 rounded-2xl bg-[#F4F9F6] border border-[#D4E8DC] flex items-center justify-between">
                <div className="flex items-center gap-3 min-w-0">
                  <InstitutionLogo institution={institution} className="w-10 h-10" />
                  <div className="min-w-0">
                    <div className="text-[12px] font-medium text-[#5A6470]">Selected Destination</div>
                    <div className="text-[15px] font-bold text-[#1A1F24] truncate">{institution.name}</div>
                  </div>
                </div>
                {isBankOrWallet && (
                  <button
                    type="button"
                    onClick={() => onSelectInstitution({ ...institution, name: '' } as any)} // triggers picker reset in parent
                    className="text-xs font-bold text-[#00A859] hover:underline px-2 py-1 shrink-0"
                  >
                    Change
                  </button>
                )}
              </div>
            )}

            {/* Favourites Section */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-[14px] font-bold text-[#1A1F24]">
                  My PayPak Favourites
                </h2>
                <button
                  type="button"
                  onClick={() => setShowAllFavs(true)}
                  className="text-[13px] font-bold text-[#1A1F24] hover:text-[#00A859]"
                >
                  See All
                </button>
              </div>

              <div className="flex items-start gap-4 overflow-x-auto no-scrollbar pb-2">
                {favourites.slice(0, 4).map((contact) => {
                  const isSelected = receiverAccount === contact.accountNumber;
                  return (
                    <button
                      key={contact.id}
                      type="button"
                      onClick={() => onSelectFavourite(contact)}
                      className="flex flex-col items-center w-[74px] shrink-0 group"
                    >
                      <div
                        className={`w-[54px] h-[54px] rounded-full flex items-center justify-center text-[16px] font-medium border transition-all ${
                          isSelected
                            ? 'border-2 border-[#00A859] ring-2 ring-[#00A859]/20'
                            : 'border-[#E6E9ED] group-hover:border-[#00A859]/50'
                        }`}
                        style={{
                          backgroundColor: contact.avatarBg,
                          color: contact.avatarText,
                        }}
                      >
                        {contact.initials}
                      </div>
                      <span className="mt-1.5 text-[12px] leading-tight font-medium text-[#1F262D] text-center line-clamp-2">
                        {contact.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile No. / Digital Account No. Switch */}
            <div className="mt-5 p-1 rounded-xl border border-[#DFE4E8] bg-white grid grid-cols-2 gap-1 shrink-0">
              <button
                type="button"
                onClick={() => onChangeInputMode('mobile')}
                className={`min-h-[40px] rounded-lg flex items-center justify-center gap-2 text-[13px] font-semibold transition-colors whitespace-nowrap px-2 ${
                  inputMode === 'mobile'
                    ? 'bg-[#C4EBD1] text-[#142019]'
                    : 'text-[#3C4650] hover:bg-slate-50'
                }`}
              >
                <User className="w-4 h-4 shrink-0" />
                <span>Mobile No.</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeInputMode('digital')}
                className={`min-h-[40px] rounded-lg flex items-center justify-center gap-2 text-[13px] font-semibold transition-colors whitespace-nowrap px-2 ${
                  inputMode === 'digital'
                    ? 'bg-[#C4EBD1] text-[#142019]'
                    : 'text-[#3C4650] hover:bg-slate-50'
                }`}
              >
                <CreditCard className="w-4 h-4 shrink-0" />
                <span>Digital Account No.</span>
              </button>
            </div>

            {/* Receiver Account Number Input (Optional) */}
            <div className="mt-4 space-y-3">
              <div>
                <label
                  htmlFor="receiver-account"
                  className="block text-[12px] font-semibold text-[#5A6470] mb-1 ml-1"
                >
                  {inputMode === 'mobile'
                    ? 'Receiver Mobile / Account Number (Optional)'
                    : 'Digital Account / IBAN Number (Optional)'}
                </label>
                <div className="flex items-center gap-3 px-4 h-[50px] rounded-full border border-[#DCE1E7] bg-white focus-within:border-[#00A859] focus-within:ring-2 focus-within:ring-[#00A859]/15 transition-all">
                  <Search className="w-5 h-5 text-[#1A1F24] shrink-0" />
                  <input
                    id="receiver-account"
                    type="text"
                    inputMode="tel"
                    value={receiverAccount}
                    onChange={(e) => onChangeReceiverAccount(e.target.value)}
                    placeholder={
                      inputMode === 'mobile'
                        ? 'Enter Receiver Number (optional)'
                        : 'Enter Account Number (optional)'
                    }
                    className="w-full bg-transparent text-[15px] text-[#1A1F24] placeholder-slate-400 focus:outline-none tabular-nums"
                  />
                  {receiverAccount && (
                    <button
                      type="button"
                      onClick={() => onChangeReceiverAccount('')}
                      aria-label="Clear number"
                      className="p-1 text-slate-400 hover:text-slate-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Receiver Name Input (Optional) */}
              <div>
                <label
                  htmlFor="receiver-name"
                  className="block text-[12px] font-semibold text-[#5A6470] mb-1 ml-1"
                >
                  Receiver Name (Optional)
                </label>
                <div className="flex items-center gap-3 px-4 h-[50px] rounded-full border border-[#DCE1E7] bg-white focus-within:border-[#00A859] focus-within:ring-2 focus-within:ring-[#00A859]/15 transition-all">
                  <UserRound className="w-5 h-5 text-[#00A859] shrink-0" />
                  <input
                    id="receiver-name"
                    type="text"
                    value={receiverName}
                    onChange={(e) => onChangeReceiverName(e.target.value)}
                    placeholder="Enter Receiver Name (optional)"
                    className="w-full bg-transparent text-[15px] text-[#1A1F24] placeholder-slate-400 focus:outline-none"
                  />
                  {receiverName && (
                    <button
                      type="button"
                      onClick={() => onChangeReceiverName('')}
                      aria-label="Clear receiver name"
                      className="p-1 text-slate-400 hover:text-slate-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-auto pt-6">
              <button
                type="submit"
                className="w-full h-[50px] rounded-full font-semibold text-[15px] flex items-center justify-center gap-2 bg-[#00A859] text-white hover:bg-[#00944E] active:scale-[0.99] shadow-sm transition-all"
              >
                <span>Next</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )
      ) : (
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {transactions.length === 0 ? (
            <div className="text-center py-12 text-sm text-slate-500">
              No transfers yet. Send money to see your transaction history.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {transactions.map((tx) => (
                <button
                  key={tx.id}
                  type="button"
                  onClick={() => onViewReceipt(tx)}
                  className="w-full py-3.5 flex items-center justify-between text-left hover:bg-slate-50 px-2 rounded-xl transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <InstitutionLogo institution={tx.institution} className="w-10 h-10" />
                    <div className="min-w-0">
                      <div className="text-[15px] font-semibold text-[#1A1F24] truncate">
                        {tx.receiverName}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5 tabular-nums">
                        {tx.receiverAccount} · {tx.dateTime}
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0 ml-3">
                    <div className="text-[15px] font-bold text-[#1A1F24] tabular-nums">
                      Rs. {tx.amount.toFixed(2)}
                    </div>
                    <div className="text-xs font-medium text-[#00A859]">View Receipt</div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Help Sheet */}
      {showHelp && (
        <div className="absolute inset-0 z-40 bg-black/45 flex items-end" onClick={() => setShowHelp(false)}>
          <div className="bg-white w-full rounded-t-3xl p-5 space-y-3" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#1A1F24]">Transfer Help</h3>
              <button type="button" onClick={() => setShowHelp(false)} className="p-1.5 rounded-full hover:bg-slate-100">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Select a bank or wallet, pick a favourite contact or enter details optionally, then proceed to send money instantly.
            </p>
            <button
              type="button"
              onClick={() => setShowHelp(false)}
              className="w-full py-2.5 rounded-full bg-[#00A859] text-white text-sm font-semibold"
            >
              Got It
            </button>
          </div>
        </div>
      )}

      {/* See All Favourites Sheet */}
      {showAllFavs && (
        <div className="absolute inset-0 z-40 bg-black/45 flex items-end" onClick={() => setShowAllFavs(false)}>
          <div className="bg-white w-full rounded-t-3xl p-5 space-y-3 max-h-[75%] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#1A1F24]">All Favourites</h3>
              <button type="button" onClick={() => setShowAllFavs(false)} className="p-1.5 rounded-full hover:bg-slate-100">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="divide-y divide-slate-100">
              {favourites.map((contact) => (
                <button
                  key={contact.id}
                  type="button"
                  onClick={() => {
                    onSelectFavourite(contact);
                    setShowAllFavs(false);
                  }}
                  className="w-full py-3 flex items-center gap-3 text-left hover:bg-slate-50 px-2 rounded-xl"
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold shrink-0"
                    style={{ backgroundColor: contact.avatarBg, color: contact.avatarText }}
                  >
                    {contact.initials}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#1A1F24]">{contact.name}</div>
                    <div className="text-xs text-slate-500 tabular-nums">{contact.accountNumber}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
