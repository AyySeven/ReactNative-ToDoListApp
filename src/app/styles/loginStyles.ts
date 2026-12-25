import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#3D87A4",
  },

  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 30,
    paddingHorizontal: 20,
  },

  loginCard: {
    width: "100%",
    maxWidth: 340,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    paddingHorizontal: 38,
    paddingVertical: 40,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.15,
    shadowRadius: 5,
  },

  heading: {
    fontSize: 22,
    color: "#444444",
    textAlign: "center",
    marginBottom: 35,
    fontWeight: "400",
  },

  label: {
    fontSize: 12,
    color: "#333333",
    marginBottom: 5,
  },

  input: {
    width: "100%",
    height: 48,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    paddingHorizontal: 15,
    fontSize: 12,
    color: "#333333",
    marginBottom: 18,
    backgroundColor: "#FFFFFF",
  },

  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: -10,
    marginBottom: 18,
  },

  checkbox: {
    width: 13,
    height: 13,
    borderWidth: 1,
    borderColor: "#999999",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 5,
  },

  checkboxChecked: {
    width: 7,
    height: 7,
    backgroundColor: "#327F9E",
  },

  checkboxText: {
    fontSize: 11,
    color: "#666666",
  },

  loginButton: {
    width: "100%",
    height: 43,
    backgroundColor: "#327F9E",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 22,
  },

  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "600",
  },

  footerButton: {
    alignItems: "center",
    marginBottom: 5,
  },

  footerText: {
    fontSize: 11,
    color: "#555555",
  },

  signupContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  signupText: {
    fontSize: 11,
    color: "#555555",
    textDecorationLine: "underline",
  },
});

export default styles;
