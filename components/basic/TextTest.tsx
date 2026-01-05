import { Text, View } from "react-native";
import React from "react";
type PersonProps = {
  name: string;
};
const TextTest = (props: PersonProps) => {
  return (
    <View>
      <Text>이름:{props.name}</Text>
    </View>
  );
};

export default TextTest;
