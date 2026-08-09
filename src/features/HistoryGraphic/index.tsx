import React from "react";
import { View, Dimensions } from "react-native";
import { LineChart } from "react-native-chart-kit";

export function HistoryGraphic(props) {
  return (
    <View style={{ backgroundColor: "#0d0d0d" }}>
      {props.infoDataGraphics != null ? (
        <LineChart
          data={{
            labels: [], // Ajuste conforme necessário
            datasets: [
              {
                data: props.infoDataGraphics.map((item: any) => item.price),
              },
            ],
          }}
          width={Dimensions.get("screen").width * .9}
          height={220}
          withHorizontalLines={true}
          withVerticalLines={false}
          yAxisLabel="$ "
          chartConfig={{
            backgroundColor: "#0d0d0d",
            backgroundGradientFrom: "#0d0d0d",
            backgroundGradientTo: "#0d0d0d",
            decimalPlaces: 2,
            color: (opacity = 1) => `rgba(254, 187, 16, ${opacity})`, // Cor dos pontos/linhas
            labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
            propsForDots: {
              r: "1",
              strokeWidth: "1",
              stroke: "#FEBC10", // Cor da borda dos pontos
            },
          }}
          style={{
            marginVertical: 8,
            borderRadius: 16,
          }}
          bezier
        />
      ) : (
        <View />
      )}
    </View>
  );
}
