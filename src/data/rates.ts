import ratesFile from '../../rates_v2.json';

export interface Rate {
  name: string;
  description: string;
  days: number;
  price: number;
  currency: string;
}

export interface RatesFile {
  version: string;
  rates: Rate[];
}

export const ratesData = ratesFile as RatesFile;
export const rates = ratesData.rates;
