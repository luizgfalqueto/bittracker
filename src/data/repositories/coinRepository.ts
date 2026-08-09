import { api } from '../../features/core/networking/api';
import { CoinHistory } from '../../domain/models/CoinHistory';

export const getUrl = (qtdDays: number): string => {
  return `/market_chart?vs_currency=usd&days=${qtdDays}&interval=daily`;
};

export const getCoinHistory = async (qtdDays: number): Promise<CoinHistory[]> => {
  try {
    const response = await api.get(getUrl(qtdDays));
    const listCoins = response.data.prices;
    
    const listCoinsMapped: CoinHistory[] = listCoins.map((item: number[]) => ({
      date: new Date(item[0]),
      price: item[1]
    }));

    return listCoinsMapped.reverse();
  } catch (error) {
    console.error("Erro na requisição:", error);
    return [];
  }
};
