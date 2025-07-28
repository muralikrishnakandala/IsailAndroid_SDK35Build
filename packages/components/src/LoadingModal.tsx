import React from "react";
import { View, StyleSheet, Modal, ActivityIndicator } from "react-native";

const LoadingModal = ({ show = false }) => {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={show}
      onRequestClose={() => {}}
    >
      <View style={styles.modalBackground}>
        <View style={styles.activityIndicatorWrapper}>
          <ActivityIndicator size="large" color="black" />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    width: "90%",
    height: 50,
    backgroundColor: "green",
    marginTop: 10,
    borderRadius: 25,
  },
  modalBackground: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.1)",
  },
  activityIndicatorWrapper: {
    // backgroundColor: "#FFFFFF",
    borderRadius: 50,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-around",
    padding: 20,
    width: 100,
    height: 100,
  },
});

export default LoadingModal;
