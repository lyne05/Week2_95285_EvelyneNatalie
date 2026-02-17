import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Image
          source={require("../assets/images/Evelyne.jpeg")}
          style={styles.image}
        />
        <Text style={styles.name}>Evelyne Natalie</Text>
        <Text style={styles.info}>00000095285</Text>
      </View>

      <View style={styles.card}>
        <Image
          source={require("../assets/images/Joshua.jpeg")}
          style={styles.image}
        />
        <Text style={styles.name}>Joshua Wijaya</Text>
        <Text style={styles.info}>00000094196</Text>
      </View>

      <View style={styles.card}>
        <Image
          source={require("../assets/images/Airin.jpeg")}
          style={styles.image}
        />
        <Text style={styles.name}>Airin Frantrishia Lay</Text>
        <Text style={styles.info}>00000093892</Text>
      </View>

      <View style={styles.card}>
        <Image
          source={require("../assets/images/Fedora.jpeg")}
          style={styles.image}
        />
        <Text style={styles.name}>Fedora Anestasia</Text>
        <Text style={styles.info}>00000091646</Text>
      </View>

      <View style={styles.card}>
        <Image
          source={require("../assets/images/Davis.jpeg")}
          style={styles.image}
        />
        <Text style={styles.name}>Davis Ariel</Text>
        <Text style={styles.info}>00000094994</Text>
      </View>

      <View style={styles.card}>
        <Image
          source={require("../assets/images/Bryan.jpeg")}
          style={styles.image}
        />
        <Text style={styles.name}>Benedict Bryan H. P.</Text>
        <Text style={styles.info}>00000094709</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  card: {
    alignItems: "center",
    marginBottom: 30,
    backgroundColor: "#f2f2f2",
    padding: 20,
    borderRadius: 15,
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 75,
    resizeMode: "cover",
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
  info: {
    fontSize: 14,
    color: "gray",
  },
});
