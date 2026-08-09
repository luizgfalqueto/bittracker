import React, {useState, useEffect} from 'react';
import { StyleSheet, Text, View, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CurrentPrice } from './src/features/CurrentPrice';
import { HistoryGraphic } from './src/features/HistoryGraphic';
import { QuotationList } from './src/features/QuotationList';
import { CoinHistory } from './src/domain/models/CoinHistory';
import { getCoinHistory } from './src/data/repositories/coinRepository';

async function getListCoins(days: number) {
  return await getCoinHistory(days);
}

export default function App() {
  const [coinsList, setCoinsList] = useState<CoinHistory[]>([]);
  const [coinsGraphicList, setGraphicCoinsList] = useState<CoinHistory[]>([]);
  const [days, setDays] = useState(7);
  const [updateData, setUpdateData] = useState(true);

  function updateDay(number: number) {
    setDays(number);
    setUpdateData(true);
  }

  useEffect(() => {

    getListCoins(days).then((data) => {
      setCoinsList(data);
      setGraphicCoinsList(data.reverse());
    });

    if(updateData) {
      setUpdateData(false);
    }
  }, [updateData]);

  return (
    <SafeAreaView style={styles.container}>

      <StatusBar/>

      <CurrentPrice currentPrice={coinsList[0]}/>

      <HistoryGraphic infoDataGraphics={coinsGraphicList}/>

      <QuotationList filterDay={updateDay} currentDays={days} listTransactions={coinsList}/>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d0d0d',
    alignItems: 'center',
    paddingTop: 40,
  },
});
