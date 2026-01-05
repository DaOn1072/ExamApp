import ImageTest from "@/components/basic/ImageTest";
import StateTest from "@/components/basic/StateTest";
import TextInputTest from "@/components/basic/TextInputTest";
import TextTest from "@/components/basic/TextTest";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

const About = () => {
  return (
    <ScrollView>
      <View style={styles.container}>
        <Text>about</Text>
        <TextTest name="김남준" />
        <TextTest name="김석진" />
        <TextTest name="전정국" />
        <TextTest name="김태형" />
        <ImageTest />
        <ImageTest />
        <ImageTest />
        <TextInputTest />
        <StateTest name="방탄소년단" />
      </View>
    </ScrollView>
  );
};

export default About;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#a8dba1ff",
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
