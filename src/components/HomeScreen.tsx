import React, { useState } from 'react';
import {
  Bell,
  LogOut,
  ChevronDown,
  Plus,
  Eye,
  EyeOff,
  Crown,
  CreditCard,
  ScanLine,
  Tag,
  Home as HomeIcon,
  X,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import {
  PayPakCheckAvatar,
  PayPakAssistantAvatar,
  PayPakWalletCardGraphic,
  BorrowCardGraphic,
  SendMoneyTileIcon,
  BillPaymentTileIcon,
  LoadsPackagesTileIcon,
  TermDepositTileIcon,
  QuickCashTileIcon,
  InsuranceTileIcon,
  RewardsTileIcon,
  VouchersTileIcon,
  SeeAllTileIcon,
} from './PayPakIcons';
import { BottomTabId, ContactFavourite, SenderProfile, TransactionRecord } from '../types/wallet';

interface HomeScreenProps {
  balance: number;
  hideBalance: boolean;
  onToggleHideBalance: () => void;
  onOpenSendMoney: () => void;
  onAddFunds: (amount: number) => void;
  onQuickPayFavourite: (contact: ContactFavourite) => void;
  onSelectTransaction: (tx: TransactionRecord) => void;
  transactions: TransactionRecord[];
  favourites: ContactFavourite[];
  senderProfile: SenderProfile;
  onUpdateSenderProfile: (profile: SenderProfile) => void;
  activeTab: BottomTabId;
  onChangeTab: (tab: BottomTabId) => void;
}

interface QuickTile {
  id: string;
  label: string;
  icon: React.ReactNode;
  description: string;
}

export function HomeScreen({
  balance,
  hideBalance,
  onToggleHideBalance,
  onOpenSendMoney,
  onAddFunds,
  onQuickPayFavourite,
  onSelectTransaction,
  transactions,
  favourites,
  senderProfile,
  onUpdateSenderProfile,
  activeTab,
  onChangeTab,
}: HomeScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [carouselPage, setCarouselPage] = useState<0 | 1>(0);
  const [showAddFundsModal, setShowAddFundsModal] = useState(false);
  const [addAmountInput, setAddAmountInput] = useState('500');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [profileNameDraft, setProfileNameDraft] = useState(senderProfile.name);
  const [profileAccountDraft, setProfileAccountDraft] = useState(senderProfile.accountNumber);
  const [activeServiceModal, setActiveServiceModal] = useState<QuickTile | null>(null);

  const primaryTiles: QuickTile[] = [
    {
      id: 'send-money',
      label: 'Send Money',
      icon: <SendMoneyTileIcon className="w-9 h-9" />,
      description: 'Transfer instantly to any PayPak Wallet, Bank, Raast, or CNIC.',
    },
    {
      id: 'bill-payment',
      label: 'Bill Payment',
      icon: <BillPaymentTileIcon className="w-9 h-9" />,
      description: 'Pay electricity, gas, water, and internet utility bills in seconds.',
    },
    {
      id: 'loads-packages',
      label: 'Loads & Packages',
      icon: <LoadsPackagesTileIcon className="w-9 h-9" />,
      description: 'Prepaid mobile top-up and weekly data bundles across all networks.',
    },
    {
      id: 'term-deposit',
      label: 'Term Deposit',
      icon: <TermDepositTileIcon className="w-9 h-9" />,
      description: 'Grow your savings with flexible profit-bearing deposit plans.',
    },
    {
      id: 'quick-cash',
      label: 'Quick Cash',
      icon: <QuickCashTileIcon className="w-9 h-9" />,
      description: 'Instant short-term credit line directly into your PayPak Wallet.',
    },
    {
      id: 'insurance',
      label: 'Insurance',
      icon: <InsuranceTileIcon className="w-9 h-9" />,
      description: 'Affordable health, device, and family protection plans.',
    },
    {
      id: 'rs1-game',
      label: 'Rs. 1 Game',
      icon: <RewardsTileIcon className="w-9 h-9" />,
      description: 'Enter weekly reward draws with just Rs. 1 from your wallet.',
    },
    {
      id: 'vouchers',
      label: 'Vouchers',
      icon: <VouchersTileIcon className="w-9 h-9" />,
      description: 'Redeem partner dining, retail, and gaming gift vouchers.',
    },
    {
      id: 'see-all',
      label: 'See All',
      icon: <SeeAllTileIcon className="w-9 h-9" />,
      description: 'Explore donations, government fees, education, and travel booking.',
    },
  ];

  const secondaryTiles: QuickTile[] = [
    {
      id: 'donations',
      label: 'Donations',
      icon: <InsuranceTileIcon className="w-9 h-9" />,
      description: 'Contribute directly to verified charities and relief funds.',
    },
    {
      id: 'gov-fees',
      label: 'Gov Fees',
      icon: <BillPaymentTileIcon className="w-9 h-9" />,
      description: 'Pay challans, taxes, and municipal fees digitally.',
    },
    {
      id: 'education',
      label: 'Education',
      icon: <TermDepositTileIcon className="w-9 h-9" />,
      description: 'School, college, and university fee payments.',
    },
    {
      id: 'bus-tickets',
      label: 'Bus & Travel',
      icon: <SendMoneyTileIcon className="w-9 h-9" />,
      description: 'Book intercity bus seats and travel passes.',
    },
    {
      id: 'gaming',
      label: 'Gaming Pins',
      icon: <VouchersTileIcon className="w-9 h-9" />,
      description: 'Top up digital entertainment and game credits.',
    },
    {
      id: 'back-main',
      label: 'Main Services',
      icon: <SeeAllTileIcon className="w-9 h-9" />,
      description: 'Return to primary wallet services.',
    },
  ];

  const displayedTiles = carouselPage === 0 ? primaryTiles : secondaryTiles;

  const filteredSearchTiles = searchQuery.trim()
    ? [...primaryTiles, ...secondaryTiles].filter((t) =>
        t.label.toLowerCase().includes(searchQuery.trim().toLowerCase())
      )
    : [];

  const filteredContacts = searchQuery.trim()
    ? favourites.filter(
        (c) =>
          c.name.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
          c.accountNumber.includes(searchQuery.trim())
      )
    : [];

  const handleTileClick = (tile: QuickTile) => {
    if (tile.id === 'send-money') {
      onOpenSendMoney();
      return;
    }
    if (tile.id === 'see-all') {
      setCarouselPage(1);
      return;
    }
    if (tile.id === 'back-main') {
      setCarouselPage(0);
      return;
    }
    setActiveServiceModal(tile);
  };

  const formattedBalance = balance.toLocaleString('en-PK', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div className="relative flex flex-col h-full bg-[#F7F8FA] text-[#1D242B]">
      {/* Main Single-Viewport Body */}
      <div className="flex-1 overflow-hidden pb-16">
        {activeTab === 'home' && (
          <div className="px-4 pt-2.5 space-y-3 h-full flex flex-col">
            {/* Top Header Bar */}
            <header className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setProfileNameDraft(senderProfile.name);
                  setProfileAccountDraft(senderProfile.accountNumber);
                  setShowProfileModal(true);
                }}
                className="flex items-center gap-2.5 min-h-[44px] text-left group"
              >
                <PayPakCheckAvatar className="w-10 h-10 shrink-0 transition-transform group-active:scale-95" />
                <div>
                  <div className="text-[17px] font-bold tracking-tight text-[#1A1F24] flex items-center gap-1.5">
                    <span>Hey There</span>
                    <span aria-hidden="true">👋</span>
                  </div>
                </div>
              </button>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setShowNotifications(true)}
                  aria-label="Notifications"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#1A1F24] hover:bg-black/5 transition-colors"
                >
                  <Bell className="w-[22px] h-[22px] stroke-[1.8]" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProfileNameDraft(senderProfile.name);
                    setProfileAccountDraft(senderProfile.accountNumber);
                    setShowProfileModal(true);
                  }}
                  aria-label="Account profile"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#D9383A] hover:bg-red-50 transition-colors"
                >
                  <LogOut className="w-[21px] h-[21px] stroke-[1.8]" />
                </button>
              </div>
            </header>

            {/* Search Bar */}
            <div className="relative">
              <div className="flex items-center gap-3 bg-white rounded-full px-3 py-2 border border-[#E6E9ED] shadow-[0_1px_2px_rgba(16,24,40,0.03)]">
                <PayPakAssistantAvatar className="w-8 h-8 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search or Ask PayPak"
                  className="w-full bg-transparent text-[15px] text-[#1A1F24] placeholder-[#5A6570] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="p-1 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Search Suggestions Dropdown */}
              {searchQuery.trim().length > 0 && (
                <div className="absolute left-0 right-0 top-14 z-30 bg-white rounded-2xl border border-slate-200 shadow-lg p-3 space-y-2">
                  {filteredSearchTiles.length === 0 && filteredContacts.length === 0 ? (
                    <p className="text-xs text-slate-500 py-2 px-1">
                      No matching PayPak services or contacts found.
                    </p>
                  ) : (
                    <>
                      {filteredSearchTiles.map((tile) => (
                        <button
                          key={tile.id}
                          type="button"
                          onClick={() => {
                            setSearchQuery('');
                            handleTileClick(tile);
                          }}
                          className="w-full flex items-center justify-between px-2.5 py-2 rounded-xl hover:bg-[#F2FAF5] text-left"
                        >
                          <div className="flex items-center gap-2.5">
                            <div className="w-7 h-7 flex items-center justify-center">{tile.icon}</div>
                            <span className="text-sm font-semibold text-[#1A1F24]">{tile.label}</span>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#00A859]" />
                        </button>
                      ))}
                      {filteredContacts.map((contact) => (
                        <button
                          key={contact.id}
                          type="button"
                          onClick={() => {
                            setSearchQuery('');
                            onQuickPayFavourite(contact);
                          }}
                          className="w-full flex items-center justify-between px-2.5 py-2 rounded-xl hover:bg-[#F2FAF5] text-left"
                        >
                          <div className="flex items-center gap-2.5">
                            <div
                              className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold"
                              style={{ backgroundColor: contact.avatarBg, color: contact.avatarText }}
                            >
                              {contact.initials}
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-[#1A1F24]">{contact.name}</div>
                              <div className="text-xs text-slate-500 tabular-nums">{contact.accountNumber}</div>
                            </div>
                          </div>
                          <span className="text-xs font-semibold text-[#00A859]">Send</span>
                        </button>
                      ))}
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Horizontal Balance + Borrow Cards */}
            <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-4 px-4 shrink-0">
              {/* Primary Wallet Card */}
              <div className="min-w-[270px] w-[77%] shrink-0 rounded-[20px] bg-gradient-to-br from-[#A6ECC0] via-[#98E7B4] to-[#87DFAA] p-4 shadow-sm flex flex-col justify-between">
                <div className="flex items-start justify-between">
                  <PayPakWalletCardGraphic className="w-[66px] h-[52px] -ml-1 -mt-1" />
                  <button
                    type="button"
                    onClick={() =>
                      setActiveServiceModal({
                        id: 'upgrade',
                        label: 'Account Upgrade',
                        icon: <Crown className="w-7 h-7 text-[#00A859]" />,
                        description: 'Unlock higher monthly transfer limits up to Rs. 1,000,000 with PayPak Pro verification.',
                      })
                    }
                    className="bg-[#6BA880]/90 hover:bg-[#5B9970] text-white text-[12px] font-semibold px-3.5 py-1 rounded-full transition-colors whitespace-nowrap"
                  >
                    Upgrade
                  </button>
                </div>

                <div className="mt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setProfileNameDraft(senderProfile.name);
                      setProfileAccountDraft(senderProfile.accountNumber);
                      setShowProfileModal(true);
                    }}
                    className="flex items-center gap-1 text-[15px] font-semibold text-[#182026] tracking-tight"
                  >
                    <span>PayPak Account</span>
                    <ChevronDown className="w-4 h-4 stroke-[2.2]" />
                  </button>

                  <div className="mt-1.5 inline-flex items-center gap-1.5 bg-[#46514B] text-white text-[11px] font-semibold px-2 py-0.5 rounded-md">
                    <Crown className="w-3 h-3 text-[#F4C44E] fill-[#F4C44E]" />
                    <span>{senderProfile.tier}</span>
                  </div>
                </div>

                <div className="mt-2.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[24px] leading-none font-extrabold text-[#161B20] tabular-nums tracking-tight">
                      {hideBalance ? 'Rs. •••••' : `Rs. ${formattedBalance}`}
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowAddFundsModal(true)}
                      aria-label="Add demo balance"
                      className="w-6 h-6 rounded-full border-[1.75px] border-[#161B20] flex items-center justify-center text-[#161B20] hover:bg-black/10 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5 stroke-[2.4]" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={onToggleHideBalance}
                    className="mt-1.5 flex items-center gap-1.5 text-[12px] font-medium text-[#2D3D34] hover:text-[#161B20]"
                  >
                    <span>{hideBalance ? 'Show Balance' : 'Hide Balance'}</span>
                    {hideBalance ? (
                      <Eye className="w-3.5 h-3.5 stroke-[1.9]" />
                    ) : (
                      <EyeOff className="w-3.5 h-3.5 stroke-[1.9]" />
                    )}
                  </button>
                </div>
              </div>

              {/* Secondary Promo Card */}
              <button
                type="button"
                onClick={() =>
                  setActiveServiceModal({
                    id: 'borrow',
                    label: 'Borrow Money',
                    icon: <BorrowCardGraphic className="w-10 h-10" />,
                    description: 'Instant micro-credit up to Rs. 50,000 disbursed directly into your PayPak Wallet.',
                  })
                }
                className="min-w-[210px] w-[62%] shrink-0 rounded-[20px] bg-gradient-to-br from-[#F7E99D] to-[#F3DC82] p-4 shadow-sm flex flex-col justify-between text-left"
              >
                <div>
                  <BorrowCardGraphic className="w-[66px] h-[52px] -ml-1 -mt-1" />
                </div>
                <div className="mt-1">
                  <div className="text-[15px] font-semibold text-[#182026]">Borrow Money</div>
                </div>
                <div className="mt-2.5">
                  <div className="text-[20px] leading-tight font-extrabold text-[#161B20]">
                    Get up to Rs. 50k
                  </div>
                  <div className="mt-1 text-[12px] font-medium text-[#4B4429]">
                    Instant loan within minutes
                  </div>
                </div>
              </button>
            </div>

            {/* Section Title */}
            <div className="shrink-0">
              <h2 className="text-[17px] font-bold text-[#1A1F24] tracking-tight">
                More with PayPak
              </h2>
            </div>

            {/* 3x3 Quick Action Grid */}
            <div className="grid grid-cols-3 gap-2.5 flex-1 min-h-0">
              {displayedTiles.map((tile) => (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => handleTileClick(tile)}
                  className="bg-white rounded-[15px] px-2 py-2.5 flex flex-col items-center justify-center gap-1.5 shadow-[0_2px_8px_rgba(15,23,42,0.04)] border border-[#EEF1F4] hover:border-[#00A859]/40 active:scale-[0.97] transition-all"
                >
                  <div className="flex items-center justify-center">{tile.icon}</div>
                  <span className="text-[11.5px] font-semibold text-[#232A31] text-center leading-tight whitespace-nowrap truncate max-w-full px-1">
                    {tile.label}
                  </span>
                </button>
              ))}
            </div>

            {/* Carousel Pagination Dots */}
            <div className="flex items-center justify-center gap-2 pb-1 shrink-0">
              <button
                type="button"
                aria-label="Main services page"
                onClick={() => setCarouselPage(0)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  carouselPage === 0 ? 'bg-[#00A859]' : 'bg-[#CBD5DF]'
                }`}
              />
              <button
                type="button"
                aria-label="More services page"
                onClick={() => setCarouselPage(1)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  carouselPage === 1 ? 'bg-[#00A859]' : 'bg-[#CBD5DF]'
                }`}
              />
            </div>
          </div>
        )}

        {activeTab === 'cards' && (
          <div className="p-4 space-y-4">
            <h2 className="text-xl font-bold text-[#1A1F24]">PayPak Cards</h2>
            <div className="rounded-2xl bg-gradient-to-br from-[#16202A] to-[#263644] text-white p-5 space-y-6 shadow-md">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold tracking-wide text-[#72F0A8]">
                  PayPak Debit Card
                </span>
                <span className="text-xs font-mono text-slate-300">VIRTUAL</span>
              </div>
              <div className="text-lg font-mono tracking-[0.2em]">4821  ••••  ••••  9042</div>
              <div className="flex items-center justify-between text-xs text-slate-300">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">Card Holder</div>
                  <div className="font-semibold text-white text-sm mt-0.5">{senderProfile.name}</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">Expires</div>
                  <div className="font-mono text-white text-sm mt-0.5">11/29</div>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenSendMoney}
              className="w-full py-3.5 rounded-full bg-[#00A859] text-white font-semibold text-sm hover:bg-[#00944E] transition-colors"
            >
              Send Money from Wallet
            </button>
          </div>
        )}

        {activeTab === 'pay' && (
          <div className="p-4 space-y-4">
            <h2 className="text-xl font-bold text-[#1A1F24]">Quick Pay & Scan</h2>
            <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col items-center text-center space-y-3">
              <div className="w-24 h-24 rounded-2xl bg-[#E8F9EF] flex items-center justify-center text-[#00A859]">
                <ScanLine className="w-12 h-12" />
              </div>
              <h3 className="text-base font-bold text-[#1A1F24]">Scan QR or Enter Number</h3>
              <p className="text-sm text-slate-500">
                Send instant payments directly to any PayPak Wallet account number.
              </p>
              <button
                type="button"
                onClick={onOpenSendMoney}
                className="w-full py-3 rounded-full bg-[#00A859] text-white font-semibold text-sm hover:bg-[#00944E] transition-colors"
              >
                Transfer Now
              </button>
            </div>
          </div>
        )}

        {activeTab === 'promotions' && (
          <div className="p-4 space-y-4">
            <h2 className="text-xl font-bold text-[#1A1F24]">Promotions & Cashback</h2>
            <div className="space-y-3">
              {[
                {
                  title: 'Zero-Fee Wallet Transfers',
                  desc: 'Send money to any PayPak Wallet account with Rs. 0.00 fee all month.',
                },
                {
                  title: '5% Cashback on Mobile Bundles',
                  desc: 'Get instant wallet cashback on weekly & monthly data packages.',
                },
                {
                  title: 'Utility Bill Bonus',
                  desc: 'Pay electricity or gas bills via PayPak and earn loyalty points.',
                },
              ].map((promo) => (
                <div key={promo.title} className="bg-white rounded-2xl p-4 border border-slate-200">
                  <div className="text-sm font-bold text-[#1A1F24]">{promo.title}</div>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{promo.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'pro' && (
          <div className="p-4 space-y-4">
            <h2 className="text-xl font-bold text-[#1A1F24]">PayPak Pro Membership</h2>
            <div className="bg-gradient-to-br from-[#9FE8B7] to-[#7CD89D] rounded-2xl p-5 space-y-2">
              <div className="inline-flex items-center gap-1.5 bg-[#3D4A43] text-white text-xs font-semibold px-2.5 py-1 rounded-md">
                <Crown className="w-3.5 h-3.5 text-[#F4C44E] fill-[#F4C44E]" />
                <span>{senderProfile.tier} Member</span>
              </div>
              <div className="text-lg font-extrabold text-[#161B20] pt-1">
                Priority Support & Higher Limits
              </div>
              <p className="text-xs text-[#22352A]">
                Monthly sending limit: Rs. 1,000,000 · Zero wallet-to-wallet transfer charges.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Fixed Bottom Navigation Bar */}
      <nav
        aria-label="Main navigation"
        className="absolute bottom-0 left-0 right-0 z-20 bg-white border-t border-[#E6E9ED] px-2 pt-1.5 pb-2 grid grid-cols-5 items-center"
      >
        {[
          { id: 'home' as BottomTabId, label: 'Home', icon: HomeIcon },
          { id: 'cards' as BottomTabId, label: 'Cards', icon: CreditCard },
          { id: 'pay' as BottomTabId, label: 'Pay', icon: ScanLine },
          { id: 'promotions' as BottomTabId, label: 'Promotions', icon: Tag },
          { id: 'pro' as BottomTabId, label: 'Pro', icon: Crown },
        ].map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeTab(item.id)}
              className="relative flex flex-col items-center justify-center min-h-[46px] gap-1"
            >
              {isActive && (
                <span className="absolute -top-1.5 w-3 h-1 rounded-full bg-[#00A859]" />
              )}
              <Icon
                className={`w-[21px] h-[21px] ${
                  isActive ? 'text-[#00A859] stroke-[2.3]' : 'text-[#3B444E] stroke-[1.7]'
                }`}
              />
              <span
                className={`text-[11px] leading-none whitespace-nowrap ${
                  isActive ? 'font-bold text-[#00A859]' : 'font-medium text-[#3B444E]'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Add Demo Funds Modal */}
      {showAddFundsModal && (
        <div className="absolute inset-0 z-40 bg-black/45 backdrop-blur-[1px] flex items-end sm:items-center justify-center p-4">
          <div className="bg-white w-full rounded-2xl p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#1A1F24]">Add Demo Balance</h3>
              <button
                type="button"
                onClick={() => setShowAddFundsModal(false)}
                className="p-1.5 rounded-full hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-500">
              Top up your PayPak Wallet demo balance to test additional transfers.
            </p>
            <div className="flex gap-2">
              {['500', '1000', '5000'].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAddAmountInput(preset)}
                  className={`flex-1 py-2 rounded-lg text-xs font-semibold border ${
                    addAmountInput === preset
                      ? 'border-[#00A859] bg-[#E8F9EF] text-[#008C49]'
                      : 'border-slate-200 text-slate-700'
                  }`}
                >
                  + Rs. {preset}
                </button>
              ))}
            </div>
            <input
              type="number"
              min="1"
              value={addAmountInput}
              onChange={(e) => setAddAmountInput(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold tabular-nums focus:outline-none focus:border-[#00A859]"
              placeholder="Enter amount"
            />
            <button
              type="button"
              onClick={() => {
                const val = parseFloat(addAmountInput);
                if (!isNaN(val) && val > 0) {
                  onAddFunds(val);
                  setShowAddFundsModal(false);
                }
              }}
              className="w-full py-3 rounded-full bg-[#00A859] text-white font-semibold text-sm hover:bg-[#00934D]"
            >
              Add to Wallet
            </button>
          </div>
        </div>
      )}

      {/* Notifications Drawer */}
      {showNotifications && (
        <div className="absolute inset-0 z-40 bg-black/45 flex items-end">
          <div className="bg-white w-full rounded-t-3xl p-5 space-y-4 max-h-[75%] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#1A1F24]">Notifications</h3>
              <button
                type="button"
                onClick={() => setShowNotifications(false)}
                className="p-1.5 rounded-full hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {transactions.length === 0 ? (
              <p className="text-sm text-slate-500 py-4 text-center">No recent notifications yet.</p>
            ) : (
              <div className="space-y-2.5">
                {transactions.slice(0, 5).map((tx) => (
                  <button
                    key={tx.id}
                    type="button"
                    onClick={() => {
                      setShowNotifications(false);
                      onSelectTransaction(tx);
                    }}
                    className="w-full text-left p-3 rounded-xl bg-[#F7FAF8] border border-slate-100 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#00A859] shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#1A1F24]">
                        Sent Rs. {tx.amount.toFixed(2)} to {tx.receiverName}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">{tx.dateTime}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Sender Profile Modal */}
      {showProfileModal && (
        <div className="absolute inset-0 z-40 bg-black/45 flex items-end sm:items-center justify-center p-4">
          <div className="bg-white w-full rounded-2xl p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#1A1F24]">My PayPak Account</h3>
              <button
                type="button"
                onClick={() => setShowProfileModal(false)}
                className="p-1.5 rounded-full hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Account Holder Name
                </label>
                <input
                  type="text"
                  value={profileNameDraft}
                  onChange={(e) => setProfileNameDraft(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#00A859]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Mobile / Account Number
                </label>
                <input
                  type="text"
                  value={profileAccountDraft}
                  onChange={(e) => setProfileAccountDraft(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm tabular-nums focus:outline-none focus:border-[#00A859]"
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                if (profileNameDraft.trim() && profileAccountDraft.trim()) {
                  onUpdateSenderProfile({
                    ...senderProfile,
                    name: profileNameDraft.trim(),
                    accountNumber: profileAccountDraft.trim(),
                  });
                  setShowProfileModal(false);
                }
              }}
              className="w-full py-3 rounded-full bg-[#00A859] text-white font-semibold text-sm hover:bg-[#00934D]"
            >
              Save Account Details
            </button>
          </div>
        </div>
      )}

      {/* Service Info Modal */}
      {activeServiceModal && (
        <div className="absolute inset-0 z-40 bg-black/45 flex items-end">
          <div className="bg-white w-full rounded-t-3xl p-5 space-y-4">
            <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto" />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {activeServiceModal.icon}
                <h3 className="text-base font-bold text-[#1A1F24]">{activeServiceModal.label}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveServiceModal(null)}
                className="p-1.5 rounded-full hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              {activeServiceModal.description}
            </p>
            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setActiveServiceModal(null)}
                className="flex-1 py-2.5 rounded-full border border-slate-300 text-sm font-semibold text-slate-700"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveServiceModal(null);
                  onOpenSendMoney();
                }}
                className="flex-1 py-2.5 rounded-full bg-[#00A859] text-white text-sm font-semibold"
              >
                Send Money Instead
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
