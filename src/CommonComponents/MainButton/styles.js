import { StyleSheet } from "react-native";
import { Colors } from "../../Utils";
import Fonts from "../../Utils/Fonts";

const styles = StyleSheet.create({
  buttonTouch: {
    backgroundColor: Colors?.PRIMARY,
    alignItems: "center",
    alignSelf: "center",
    marginVertical: 10,
    borderRadius: 24,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "center",
  },
  titleStyle: {
    fontSize: 14,
    color: Colors?.WHITE,
    textAlign: "center",
    fontFamily: Fonts?.openSansBold,
  },
});

export default styles;
