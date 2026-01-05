import { Image, StyleSheet, Text, View } from "react-native";
import React from "react";

const ImageTest = () => {
  return (
    <View>
      <Image
        source={{
          uri: "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F076%2F2023%2F08%2F24%2F2023082501001750900223888_20250806025459485.jpg&type=a340",
        }}
        style={{ width: 200, height: 200 }}
      />
    </View>
  );
};

export default ImageTest;
