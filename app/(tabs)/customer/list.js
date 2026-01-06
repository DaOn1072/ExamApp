import { getMembers } from "@/api/customerAPI";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import CustomerList from "../../../components/customer/CustomerList";

const List = () => {
  const [members, setMembers] = useState([]);

  useEffect(() => {
    const axiosdata = async () => {
      try {
        const data = await getMembers();
        console.log("--------------------------", data);
        setMembers(data);
      } catch (e) {
        console.log("실패", e);
      }
    };
    axiosdata();
  }, []);

  return (
    <View style={styles.container}>
      <Text>list</Text>
      {/* <FlatListTest members={members} /> */}
      <CustomerList members={members} />
    </View>
  );
};

export default List;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
  },
});
