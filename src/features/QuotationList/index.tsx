import React, { Fragment } from "react";
import { View, Text, TouchableOpacity, ScrollView, FlatList } from "react-native";
import styles from "./style";
import { QuotationItem } from "./QuotationItem";

export function QuotationList(props: any) {
  const daysQuery = props.filterDay;
  const currentDays = props.currentDays; // Assumindo que App.tsx passará o estado atual

  const getButtonStyle = (days: number) => {
    return currentDays === days ? styles.buttonQueryActive : styles.buttonQuery;
  };

  const getTextButtonStyle = (days: number) => {
    return currentDays === days ? styles.textButtonQueryActive : styles.textFilterButton;
  };

  return (
    <FlatList 
      data={props.listTransactions}
      keyExtractor={(item) => item.date.toString()}
      ListHeaderComponent={
        <View style={styles.filters}>
          <TouchableOpacity style={getButtonStyle(7)} onPress={()=>daysQuery(7)}>
            <Text style={getTextButtonStyle(7)}>7D</Text>
          </TouchableOpacity>
          <TouchableOpacity style={getButtonStyle(15)} onPress={()=>daysQuery(15)}>
            <Text style={getTextButtonStyle(15)}>15D</Text>
          </TouchableOpacity>
          <TouchableOpacity style={getButtonStyle(30)} onPress={()=>daysQuery(30)}>
            <Text style={getTextButtonStyle(30)}>1M</Text>
          </TouchableOpacity>
          <TouchableOpacity style={getButtonStyle(90)} onPress={()=>daysQuery(90)}>
            <Text style={getTextButtonStyle(90)}>3M</Text>
          </TouchableOpacity>
          <TouchableOpacity style={getButtonStyle(180)} onPress={()=>daysQuery(180)}>
            <Text style={getTextButtonStyle(180)}>6M</Text>
          </TouchableOpacity>
        </View>
      }
      renderItem={({item}) => {
        return <QuotationItem item={item}/>
      }}
    />
  );
}
