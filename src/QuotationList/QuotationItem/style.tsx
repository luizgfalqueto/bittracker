import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  mainContent: {
    width: "95%",
    height: "auto",
    marginLeft: "3%",
    marginBottom: 15,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
  },
  contextLeft: {
    width: "36%",
    height: "100%",
    alignItems: "flex-start",
  },
  contextRight: {
    width: "60%",
    alignItems: "flex-end",
  },
  price: {
    marginLeft: 10,
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18
  },
  dateQuotation: {
    marginLeft: 10,
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14
  },
  boxLogo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  logo: {
    width: 40,
    height: 40,
    marginLeft: 2
  }
});

export default styles;