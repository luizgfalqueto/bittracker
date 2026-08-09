import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  filters: {
    width: "100%",
    flexDirection: "row",
    paddingVertical: 15,
    marginBottom: 8,
    justifyContent:"space-evenly",
  },
  buttonQuery: {
    width: 50,
    height: 30,
    backgroundColor: "#FEBC10",
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonQueryActive: {
    width: 50,
    height: 30,
    backgroundColor: "#f50d41", // Cor de destaque para o ativo
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  textFilterButton: {
    color: "#222222",
    fontWeight: "bold",
    fontSize: 14,
  },
  textButtonQueryActive: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
});

export default styles;