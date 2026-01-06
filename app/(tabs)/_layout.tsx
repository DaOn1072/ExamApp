import AntDesign from "@expo/vector-icons/AntDesign";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, Tabs } from "expo-router";
import React from "react";
import { StyleSheet } from "react-native";

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <AntDesign name="aliwangwang" size={24} color="black" />,
          tabBarLabelStyle: {
            fontSize: 16,
            fontFamily: "Georgia",
            fontWeight: 300,
          },
          tabBarBadge: 2,
          tabBarBadgeStyle: {
            color: "black",
            backgroundColor: "yellow",
          },
        }}
      />
      <Tabs.Screen
        name="about"
        options={{
          title: "basic컴포넌트",
          tabBarIcon: ({ color }) => <FontAwesome name="home" size={24} color="black" />,
        }}
      />
      <Tabs.Screen
        name="flextest"
        options={{
          title: "flex테스트",
          tabBarIcon: ({ color }) => <FontAwesome name="home" size={24} color="black" />,
        }}
      />
      <Tabs.Screen
        name="customer"
        options={{
          title: "목록확인",
          tabBarIcon: ({ focused }) => (
            <Ionicons name="list" color={focused ? "black" : "gray"} size={24} />
          ),
        }}
        listeners={{
          tabPress: () => {
            router.push("/(tabs)/customer/list");
          },
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({});
