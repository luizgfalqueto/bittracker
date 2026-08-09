import React from "react";
import { View, Text, Image } from "react-native";
import styles from "./style";

export function CurrentPrice(props) {
  const currentPrice = props.currentPrice;

  const formattedDate = currentPrice == null ? '' : currentPrice.date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  return (
    <View style={styles.headerPrice}>
      <Image style={styles.logo} source={require("../../../img/bitcoin_logo.png")}/>
      {currentPrice && <Text style={styles.currentPrice}>$ {currentPrice.price.toFixed(3)}</Text>}
      {currentPrice && <Text style={styles.textPrice}>last quotation: {formattedDate}</Text>}
    </View>
  );
}