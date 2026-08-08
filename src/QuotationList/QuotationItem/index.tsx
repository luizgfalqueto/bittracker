import React, { Fragment } from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import styles from "./style";

export function QuotationItem() {
  return (
    <View style={styles.mainContent}>
      <View style={styles.contextLeft}>
        <View style={styles.boxLogo}>
          <Image style={styles.logo} source={require("../../../img/bitcoin_logo.png")}/>
          <Text style={styles.dateQuotation}> 08/08/2026</Text>
        </View>
      </View>
      <View style={styles.contextRight}>
          <Text style={styles.price}>$ 54420.007</Text>
        </View>
    </View>
  );
}