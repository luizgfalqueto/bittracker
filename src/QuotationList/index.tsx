import React, { Fragment } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import styles from "./style";

export function QuotationList() {
  return (
    <Fragment>
      <View style={styles.filters}>
        <TouchableOpacity style={styles.buttonQuery} onPress={()=>{}}>
          <Text style={styles.textFilterButton}>7D</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonQuery} onPress={()=>{}}>
          <Text style={styles.textFilterButton}>15D</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonQuery} onPress={()=>{}}>
          <Text style={styles.textFilterButton}>1M</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonQuery} onPress={()=>{}}>
          <Text style={styles.textFilterButton}>3M</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonQuery} onPress={()=>{}}>
          <Text style={styles.textFilterButton}>6M</Text>
        </TouchableOpacity>
      </View>
    </Fragment>
    
  );
}