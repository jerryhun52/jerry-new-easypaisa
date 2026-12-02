import React, { useEffect, useState } from 'react';
import { RotateCcw, PlusCircle, ReceiptText, ArrowRight, Download } from 'lucide-react';
import { HomeScreen } from './components/HomeScreen';
import { SendMoneySheet } from './components/SendMoneySheet';
import { TransferScreen } from './components/TransferScreen';
import { EnterAmountScreen } from './components/EnterAmountScreen';
import { ConfirmScreen } from './components/ConfirmScreen';
import { SendingScreen } from './components/SendingScreen';
import { SuccessScreen } from './components/SuccessScreen';
import { ReceiptScreen } from './components/ReceiptScreen';
import { PayPakLogoMark } from './components/PayPakIcons';
import {
  BottomTabId,
  ContactFavourite,
  ScreenId,
  SenderProfile,
  TransactionRecord,
  TransferDraft,
  TransferMethod,
} from './types/wallet';

const STORAGE_KEY = 'paypak_wallet_state_v1';
const INITIAL_BALANCE = 708.23;

const DEFAULT_FAVOURITES: ContactFavourite[] = [
  {
    id: 'fav-1',
    name: 'Samreen Bibi',
    accountNumber: '03001234567',
    initials: 'SB',
    avatarBg: '#F4F5F7',
    avatarText: '#1F262D',
  },
  {
    id: 'fav-2',
    name: 'Ehsan Khan',
    accountNumber: '03129876543',
    initials: 'EK',
    avatarBg: '#E3F6EA',
    avatarText: '#0A7A40',
  },
  {
    id: 'fav-3',
    name: 'Muhammad Tahir',
    accountNumber: '03155462965',
    initials: 'MT',
    avatarBg: '#F4F5F7',
    avatarText: '#1F262D',
  },
  {
    id: 'fav-4',
    name: 'Ayesha Siddiqui',
    accountNumber: '03334455667',
    initials: 'AS',
    avatarBg: '#FDF3D7',
    avatarText: '#7D5C12',
  },
];

const DEFAULT_SENDER: SenderProfile = {
  name: 'Muhammad Junaid',
  accountNumber: '03251720800',
  tier: 'Pro',
};

function formatNowDateTime(): string {
  const now = new Date();
  const day = now.getDate();
  const month = now.toLocaleString('en-US', { month: 'long' });
  const year = now.getFullYear();
  const time = now.toLocaleString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  return `${day} ${month} ${year}, ${time}`;
}

function generateTransactionId(): string {
  const randomDigits = Math.floor(10000000000 + Math.random() * 89999999999);
  return String(randomDigits);
}

const INITIAL_DRAFT: TransferDraft = {
  method: 'paypak',
  inputMode: 'mobile',
  receiverAccount: '',
  receiverName: '',
  amountStr: '',
  message: '',
  fundingSource: 'PayPak Wallet',
  institution: {
    name: 'Easypaisa',
    type: 'easypaisa',
    imageUrl: '/assets/aistudio/Refined_Charcoal_and_Green_E-Mark_4a68c0fa.webp',
  },
};

export default function App() {
  const [balance, setBalance] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.balance === 'number') return parsed.balance;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_BALANCE;
  });

  const [transactions, setTransactions] = useState<TransactionRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.transactions)) return parsed.transactions;
      }
    } catch {
      // ignore
    }
    return [];
  });

  const [senderProfile, setSenderProfile] = useState<SenderProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.senderProfile) return parsed.senderProfile;
      }
    } catch {
      // ignore
    }
    return DEFAULT_SENDER;
  });

  const [favourites, setFavourites] = useState<ContactFavourite[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.favourites) && parsed.favourites.length > 0) {
          return parsed.favourites;
        }
      }
    } catch {
      // ignore
    }
    return DEFAULT_FAVOURITES;
  });

  const [hideBalance, setHideBalance] = useState(false);
  const [screen, setScreen] = useState<ScreenId>('home');
  const [activeTab, setActiveTab] = useState<BottomTabId>('home');
  const [sendSheetOpen, setSendSheetOpen] = useState(false);
  const [draft, setDraft] = useState<TransferDraft>(INITIAL_DRAFT);
  const [activeTransaction, setActiveTransaction] = useState<TransactionRecord | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ balance, transactions, senderProfile, favourites })
      );
    } catch {
      // ignore storage errors
    }
  }, [balance, transactions, senderProfile, favourites]);

  const handleSelectMethod = (method: TransferMethod) => {
    setSendSheetOpen(false);
    let defaultInst = method === 'paypak' ? {
      name: 'Easypaisa',
      type: 'easypaisa' as const,
      imageUrl: '/assets/aistudio/Refined_Charcoal_and_Green_E-Mark_4a68c0fa.webp',
    } : undefined;

    setDraft({
      ...INITIAL_DRAFT,
      method,
      institution: defaultInst,
    });
    setScreen('transfer');
  };

  const handleQuickPayFavourite = (contact: ContactFavourite) => {
    setDraft({
      ...INITIAL_DRAFT,
      receiverAccount: contact.accountNumber,
      receiverName: contact.name,
    });
    setScreen('amount');
  };

  const handleConfirmSend = (saveAsFavourite: boolean) => {
    const amount = parseFloat(draft.amountStr || '0');
    if (isNaN(amount) || amount <= 0 || amount > balance) return;

    const cleanName = draft.receiverName.trim() || (draft.institution?.name ? `${draft.institution.name} Recipient` : 'Valued Recipient');
    const cleanAccount = draft.receiverAccount.trim() || '0300-1234567';

    if (
      saveAsFavourite &&
      cleanAccount &&
      !favourites.some((f) => f.accountNumber === cleanAccount)
    ) {
      const words = cleanName.split(/\s+/).filter(Boolean);
      const initials =
        words.length >= 2
          ? `${words[0][0]}${words[1][0]}`.toUpperCase()
          : cleanName.slice(0, 2).toUpperCase();
      const newFav: ContactFavourite = {
        id: `fav-${Date.now()}`,
        name: cleanName,
        accountNumber: cleanAccount,
        initials,
        avatarBg: '#E3F6EA',
        avatarText: '#0A7A40',
      };
      setFavourites((prev) => [newFav, ...prev]);
    }

    const newTx: TransactionRecord = {
      id: `tx-${Date.now()}`,
      transactionId: generateTransactionId(),
      dateTime: formatNowDateTime(),
      fundingSource: `${draft.fundingSource} Account`,
      method: draft.method,
      receiverName: cleanName,
      receiverAccount: cleanAccount,
      senderName: senderProfile.name,
      senderAccount: senderProfile.accountNumber,
      amount,
      fee: 0,
      message: draft.message.trim() || undefined,
      institution: draft.institution,
    };

    setBalance((prev) => Math.max(0, Number((prev - amount).toFixed(2))));
    setTransactions((prev) => [newTx, ...prev]);
    setActiveTransaction(newTx);
    setScreen('sending');
  };

  const handleResetDemo = () => {
    setBalance(INITIAL_BALANCE);
    setTransactions([]);
    setSenderProfile(DEFAULT_SENDER);
    setDraft(INITIAL_DRAFT);
    setActiveTransaction(null);
    setScreen('home');
    setActiveTab('home');
    setSendSheetOpen(false);
  };

  const steps: { id: ScreenId; label: string }[] = [
    { id: 'home', label: '1. Home' },
    { id: 'transfer', label: '2. Receiver' },
    { id: 'amount', label: '3. Amount' },
    { id: 'confirm', label: '4. Confirm' },
    { id: 'success', label: '5. Done' },
    { id: 'receipt', label: '6. Receipt' },
  ];

  return (
    <div className="min-h-dvh w-full bg-[#EFF3F0] lg:py-6 lg:px-8 flex items-center justify-center">
      <div className="w-full lg:max-w-6xl lg:grid lg:grid-cols-[412px_1fr] lg:gap-8 items-center">
        {/* Mobile App Viewport */}
        <main className="relative w-full h-dvh lg:h-[820px] lg:max-h-[90vh] lg:w-[412px] bg-white lg:rounded-[32px] lg:shadow-[0_24px_60px_rgba(15,23,42,0.14)] lg:border lg:border-slate-200/90 overflow-hidden flex flex-col">
          {screen === 'home' && (
            <HomeScreen
              balance={balance}
              hideBalance={hideBalance}
              onToggleHideBalance={() => setHideBalance((v) => !v)}
              onOpenSendMoney={() => setSendSheetOpen(true)}
              onAddFunds={(amt) =>
                setBalance((prev) => Number((prev + amt).toFixed(2)))
              }
              onQuickPayFavourite={handleQuickPayFavourite}
              onSelectTransaction={(tx) => {
                setActiveTransaction(tx);
                setScreen('receipt');
              }}
              transactions={transactions}
              favourites={favourites}
              senderProfile={senderProfile}
              onUpdateSenderProfile={setSenderProfile}
              activeTab={activeTab}
              onChangeTab={setActiveTab}
            />
          )}

          {screen === 'transfer' && (
            <TransferScreen
              method={draft.method}
              inputMode={draft.inputMode}
              receiverAccount={draft.receiverAccount}
              receiverName={draft.receiverName}
              institution={draft.institution}
              favourites={favourites}
              transactions={transactions}
              onBack={() => setScreen('home')}
              onChangeInputMode={(mode) =>
                setDraft((prev) => ({ ...prev, inputMode: mode }))
              }
              onChangeReceiverAccount={(val) =>
                setDraft((prev) => ({ ...prev, receiverAccount: val }))
              }
              onChangeReceiverName={(val) =>
                setDraft((prev) => ({ ...prev, receiverName: val }))
              }
              onSelectInstitution={(inst) =>
                setDraft((prev) => ({ ...prev, institution: inst }))
              }
              onSelectFavourite={(contact) =>
                setDraft((prev) => ({
                  ...prev,
                  receiverAccount: contact.accountNumber,
                  receiverName: contact.name,
                }))
              }
              onProceed={() => setScreen('amount')}
              onViewReceipt={(tx) => {
                setActiveTransaction(tx);
                setScreen('receipt');
              }}
            />
          )}

          {screen === 'amount' && (
            <EnterAmountScreen
              receiverName={draft.receiverName || (draft.institution?.name ? `${draft.institution.name} Recipient` : 'Valued Recipient')}
              receiverAccount={draft.receiverAccount || '0300-1234567'}
              institution={draft.institution}
              balance={balance}
              amountStr={draft.amountStr}
              message={draft.message}
              onBack={() => setScreen('transfer')}
              onChangeAmount={(val) =>
                setDraft((prev) => ({ ...prev, amountStr: val }))
              }
              onChangeMessage={(val) =>
                setDraft((prev) => ({ ...prev, message: val }))
              }
              onNext={() => setScreen('confirm')}
            />
          )}

          {screen === 'confirm' && (
            <ConfirmScreen
              balance={balance}
              receiverName={draft.receiverName || (draft.institution?.name ? `${draft.institution.name} Recipient` : 'Valued Recipient')}
              receiverAccount={draft.receiverAccount || '0300-1234567'}
              institution={draft.institution}
              amount={parseFloat(draft.amountStr || '0')}
              fundingSource={draft.fundingSource}
              message={draft.message}
              isAlreadyFavourite={favourites.some(
                (f) => f.accountNumber === (draft.receiverAccount || '0300-1234567').trim()
              )}
              onBack={() => setScreen('amount')}
              onChangeFundingSource={(src) =>
                setDraft((prev) => ({ ...prev, fundingSource: src }))
              }
              onConfirmSend={handleConfirmSend}
            />
          )}

          {screen === 'sending' && (
            <SendingScreen onComplete={() => setScreen('success')} />
          )}

          {screen === 'success' && activeTransaction && (
            <SuccessScreen
              transaction={activeTransaction}
              onBackToHome={() => {
                setDraft(INITIAL_DRAFT);
                setScreen('home');
                setActiveTab('home');
              }}
              onViewReceipt={() => setScreen('receipt')}
            />
          )}

          {screen === 'receipt' && activeTransaction && (
            <ReceiptScreen
              transaction={activeTransaction}
              onBackToHome={() => {
                setDraft(INITIAL_DRAFT);
                setScreen('home');
                setActiveTab('home');
              }}
            />
          )}

          <SendMoneySheet
            open={sendSheetOpen}
            onClose={() => setSendSheetOpen(false)}
            onSelectMethod={handleSelectMethod}
          />
        </main>

        {/* Desktop Companion Ledger & Controls (hidden on mobile) */}
        <aside className="hidden lg:flex flex-col gap-6 bg-white rounded-3xl border border-slate-200/80 p-8 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-5">
            <div className="flex items-center gap-3">
              <PayPakLogoMark className="w-10 h-10" />
              <div>
                <h2 className="text-xl font-bold text-[#1A1F24] tracking-tight">
                  PayPak Wallet
                </h2>
                <p className="text-sm text-slate-500">
                  Interactive mobile wallet transfer &amp; receipt prototype
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href="/paypak-wallet-mobile.html"
                download="paypak-wallet-mobile.html"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#00A859] text-white text-xs font-semibold hover:bg-[#00944E] transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download HTML</span>
              </a>

              <button
                type="button"
                onClick={handleResetDemo}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Demo</span>
              </button>
            </div>
          </div>

          {/* Flow Progress Tracker */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
              Transfer Flow Stage
            </div>
            <div className="grid grid-cols-3 gap-2">
              {steps.map((step) => {
                const isCurrent = screen === step.id;
                return (
                  <div
                    key={step.id}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                      isCurrent
                        ? 'bg-[#E8F9EF] border-[#00A859] text-[#008C49]'
                        : 'bg-slate-50 border-slate-100 text-slate-500'
                    }`}
                  >
                    {step.label}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Account Summary Row */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#F4FBF6] border border-[#D4EEDB] p-4">
              <div className="text-xs font-medium text-slate-500">Available Balance</div>
              <div className="mt-1 text-2xl font-extrabold text-[#1A1F24] tabular-nums">
                Rs. {balance.toLocaleString('en-PK', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
              <button
                type="button"
                onClick={() => setBalance((prev) => Number((prev + 1000).toFixed(2)))}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#00A859] hover:underline"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>Add Rs. 1,000 Demo Funds</span>
              </button>
            </div>

            <div className="rounded-2xl bg-slate-50 border border-slate-200/70 p-4 flex flex-col justify-between">
              <div>
                <div className="text-xs font-medium text-slate-500">Active Sender</div>
                <div className="mt-1 text-base font-bold text-[#1A1F24]">
                  {senderProfile.name}
                </div>
                <div className="text-xs text-slate-500 tabular-nums mt-0.5">
                  {senderProfile.accountNumber}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setScreen('home');
                  setSendSheetOpen(true);
                }}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#00A859] hover:underline"
              >
                <span>Start New Transfer</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Transaction Ledger */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-[#1A1F24]">
                Completed Transactions ({transactions.length})
              </h3>
              <span className="text-xs text-slate-400">Click any entry to view receipt</span>
            </div>

            {transactions.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500">
                Tap <strong>Send Money</strong> on the mobile screen to walk through entering an account number, receiver name, amount, confirmation, and receipt.
              </div>
            ) : (
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden max-h-[250px] overflow-y-auto">
                {transactions.map((tx) => (
                  <button
                    key={tx.id}
                    type="button"
                    onClick={() => {
                      setActiveTransaction(tx);
                      setScreen('receipt');
                    }}
                    className="w-full px-4 py-3 flex items-center justify-between hover:bg-[#F7FBF8] transition-colors text-left"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-full bg-[#E8F9EF] text-[#00A859] flex items-center justify-center shrink-0">
                        <ReceiptText className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#1A1F24] truncate">
                          {tx.receiverName}
                        </div>
                        <div className="text-xs text-slate-500 tabular-nums">
                          {tx.receiverAccount} · #{tx.transactionId}
                        </div>
                      </div>
                    </div>
                    <div className="text-right shrink-0 ml-3">
                      <div className="text-sm font-bold text-[#1A1F24] tabular-nums">
                        Rs. {tx.amount.toFixed(2)}
                      </div>
                      <div className="text-[11px] font-medium text-[#00A859]">View Receipt</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
