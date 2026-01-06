import { FlatList, StyleSheet, Text, View } from "react-native";

// tsx파일은 타입스크립트로 작업하는 파일
// export interface Member {
//   customerGenerateId: number;
//   name: string;
//   userId: string;
// }

// interface CustomerListType {
//   members: Member[];
// }

// const CustomerList = ({ members = [] }: CustomerListType) => {

const CustomerList = ({ members }) => {
  return (
    <View style={styles.container}>
      <Text>FlatListTest</Text>

      <FlatList
        data={members}
        renderItem={({ item }) => <Text style={styles.item}>{item.name}</Text>}
        keyExtractor={(item) => item.customerGenerateId}
      />
    </View>
  );
};

export default CustomerList;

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
