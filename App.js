import { Platform, StyleSheet, Text, View, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CurrentPrice } from './src/CurrentPrice';
import { HistoryGraphic } from './src/HistoryGraphic';
import { QuotationList } from './src/QuotationList';
import { QuotationItem } from './src/QuotationList/QuotationItem';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>

      <StatusBar style="auto" backgroundColor='#f50d41' barStyle='light-content' />

      <CurrentPrice/>

      <HistoryGraphic/>

      <QuotationList/>

      <QuotationItem/>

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
