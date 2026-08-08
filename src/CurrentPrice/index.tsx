import React from "react";
import { View, Text, Image } from "react-native";
import styles from "./style";

export function CurrentPrice() {
  return (
    <View style={styles.headerPrice}>
      <Image style={styles.logo} source={require("../../img/bitcoin_logo.png")}/>
      <Text style={styles.currentPrice}>$ 54423.355</Text>
      <Text style={styles.textPrice}>last quotation</Text>
    </View>
  );
}