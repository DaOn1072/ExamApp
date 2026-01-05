import React, { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

const TextInputTest = () => {
  const [text, setText] = useState("");

  return (
    <View>
      <Text>TextInput테스트</Text>
      <TextInput
        style={{
          height: 40,
          padding: 5,
          marginHorizontal: 10,
          borderWidth: 1,
        }}
        onChangeText={(newText) => {
          setText(newText);
          console.log(text);
        }}
        placeholder="데이터"
        defaultValue="입력할 내용을 적으세요"
      />
    </View>
  );
};

export default TextInputTest;

const styles = StyleSheet.create({});
