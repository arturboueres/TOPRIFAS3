export interface RaffleInfo {
  title: string;
  description: string;
  pricePerNumber: number;
  prizeImage: string;
  totalNumbers: number;
  prize: string;
}

export interface FormData {
  name: string;
  email: string;
  cpf: string;
  phone: string;
}

export interface PixData {
  qrcode: string;
  copy_paste: string;
}