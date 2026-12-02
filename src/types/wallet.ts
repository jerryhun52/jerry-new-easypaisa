export type ScreenId =
  | 'home'
  | 'transfer'
  | 'amount'
  | 'confirm'
  | 'sending'
  | 'success'
  | 'receipt';

export type BottomTabId = 'home' | 'cards' | 'pay' | 'promotions' | 'pro';

export type TransferMethod = 'paypak' | 'bank' | 'wallet' | 'raast' | 'cnic';

export type AccountInputMode = 'mobile' | 'digital';

export interface ContactFavourite {
  id: string;
  name: string;
  accountNumber: string;
  initials: string;
  avatarBg: string;
  avatarText: string;
  bankLabel?: string;
}

export interface InstitutionInfo {
  name: string;
  type: 'bank' | 'wallet' | 'easypaisa' | 'raast' | 'cnic';
  logoText?: string;
  logoBg?: string;
  logoColor?: string;
  imageUrl?: string;
}

export interface TransactionRecord {
  id: string;
  transactionId: string;
  dateTime: string;
  fundingSource: string;
  method: TransferMethod;
  receiverName: string;
  receiverAccount: string;
  senderName: string;
  senderAccount: string;
  amount: number;
  fee: number;
  message?: string;
  institution?: InstitutionInfo;
}

export interface SenderProfile {
  name: string;
  accountNumber: string;
  tier: 'Pro' | 'Standard';
}

export interface TransferDraft {
  method: TransferMethod;
  inputMode: AccountInputMode;
  receiverAccount: string;
  receiverName: string;
  amountStr: string;
  message: string;
  fundingSource: string;
  institution?: InstitutionInfo;
}

