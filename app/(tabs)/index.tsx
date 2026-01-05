import { Platform, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.pageTitle}>쇼핑몰</Text>
      <View style={styles.listView}>
        <Text style={styles.listTitle}>카테고리</Text>
      </View>
      <View style={styles.separator} />
      <View>
        <Text style={styles.listTitle}>상품목록</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === "android" ? 20 : 0,
    backgroundColor: "#f0f0f8",
  },
  pageTitle: {
    marginBottom: 35,
    paddingHorizontal: 15,
    fontSize: 55,
    fontWeight: "600",
  },
  listView: {
    flex: 1,
  },
  listTitle: {
    marginBottom: 25,
    fontSize: 25,
    paddingHorizontal: 15,
    fontWeight: "500",
  },
  separator: {
    marginHorizontal: 10,
    marginTop: 25,
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0, 0, 0, 0.5)",
  },
});
