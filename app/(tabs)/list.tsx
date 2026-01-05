import FlatListTest from "@/components/basic/FlatListTest";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const List = () => {
  return (
    <View style={styles.container}>
      <Text>list</Text>
      <FlatListTest />
    </View>
  );
};

export default List;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
  },
});
