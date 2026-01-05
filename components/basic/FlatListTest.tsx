import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

const FlatListTest = () => {
  return (
    <View style={styles.container}>
      <Text>FlatListTest</Text>
      {/* FlatList
        data => FlatList에 출력될 데이터
        renderItem => 한 항목에 대한 디자인(데이터가 어떻게 출력될지를 명시) 
        keyExtractor => 리스트에 포함된 각 아이템에 고유의 값들을 부여
    */}
      <FlatList
        data={[
          { id: 1, key: "전정국" },
          { id: 2, key: "김태형" },
          { id: 3, key: "박지민" },
          { id: 4, key: "박보검" },
          { id: 5, key: "민윤기" },
          { id: 6, key: "정호석" },
          { id: 7, key: "김남준" },
          { id: 8, key: "김종현" },
          { id: 9, key: "박보검" },
          { id: 10, key: "민윤기" },
          { id: 11, key: "정호석" },
          { id: 12, key: "김남준" },
          { id: 13, key: "김종현" },
        ]}
        renderItem={({ item }) => <Text style={styles.item}>{item.key}</Text>}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
};

export default FlatListTest;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 22,
  },
  item: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
    fontSize: 14,
    height: 60,
  },
});
