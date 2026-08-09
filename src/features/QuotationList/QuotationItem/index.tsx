import React, { Fragment } from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import styles from "./style";

export function QuotationItem(props: any) {
  const item = props.item;

  const formattedDate = item.date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  const formattedPrice = item.price.toFixed(3);

  return (
    <View style={styles.mainContent}>
      <View style={styles.contextLeft}>
        <View style={styles.boxLogo}>
          <Image style={styles.logo} source={require("../../../../img/bitcoin_logo.png")}/>
          <Text style={styles.dateQuotation}>{formattedDate}</Text>
        </View>
      </View>
      <View style={styles.contextRight}>
          <Text style={styles.price}>$ {formattedPrice}</Text>
        </View>
    </View>
  );
}
