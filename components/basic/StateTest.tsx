import React, { useState } from "react";
import { Button, Text, View } from "react-native";

type MyType = {
  name: string;
};

const StateTest = (props: MyType) => {
  const [ledState, setledState] = useState(false);

  return (
    <View>
      <Text>StateTest: {props.name}</Text>
      <Button
        onPress={() => {
          setledState(!ledState);
        }}
        title={ledState ? "ledOff" : "ledOn"}
      />
    </View>
  );
};

export default StateTest;
