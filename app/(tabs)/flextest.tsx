import FlexExam from "@/components/basic/FlexExam";
import React from "react";
import { Text, View } from "react-native";

const Flextest = () => {
  return (
    <View style={{ flex: 1 }}>
      <Text>flextest</Text>
      <FlexExam />
      <Text>flextest2</Text>
    </View>
  );
};

export default Flextest;
