import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";

export default function YourOrderScreen({ navigation }) {
  const [items, setItems] = useState([
    {
      id: "1",
      name: "Tandoori Chicken",
      price: 200,
      qty: 1,
      image:
        "https://www.cubesnjuliennes.com/wp-content/uploads/2022/12/Tandoori-Chicken-Recipe-500x375.jpg",
    },
    {
      id: "2",
      name: "Oreo Dessert",
      price: 160,
      qty: 1,
      image:
        "https://belleofthekitchen.com/wp-content/uploads/2024/06/no-bake-oreo-dessert-1-2.jpg",
    },
    {
      id: "3",
      name: "Chicken Kathi Roll",
      price: 140,
      qty: 1,
      image:
        "https://ministryofcurry.com/wp-content/uploads/2020/05/chicken-kathi-rolls_.jpg",
    },
  ]);

  const increment = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decrement = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id && item.qty > 1 ? { ...item, qty: item.qty - 1 } : item
      )
    );
  };

  const totalPrice = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Your order</Text>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.details}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>₹ {item.price}</Text>
            </View>
            <View style={styles.qtyContainer}>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => decrement(item.id)}
              >
                <Text style={styles.qtyText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.qtyNumber}>{item.qty}</Text>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => increment(item.id)}
              >
                <Text style={styles.qtyText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* Footer with total and buttons */}
      <View style={styles.footer}>
        <Text style={styles.totalLabel}>Total Price</Text>
        <Text style={styles.totalValue}>₹ {totalPrice}</Text>
      </View>

      <TouchableOpacity style={styles.checkoutBtn} onPress={() => navigation.navigate("DeliveryAddress")}>
        <Text style={styles.checkoutText}>Check out</Text>
      </TouchableOpacity>

      {/* <TouchableOpacity style={styles.addCartBtn} onPress={() => navigation.navigate('DeliveryAddress')}>
        <Text style={styles.addCartText}>Add to Cart</Text>
      </TouchableOpacity> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 15 },
  header: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9f9f9",
    marginVertical: 8,
    padding: 10,
    borderRadius: 8,
  },
  image: { width: 60, height: 60, borderRadius: 8, marginRight: 10 },
  details: { flex: 1 },
  name: { fontSize: 16, fontWeight: "600" },
  price: { fontSize: 14, color: "gray" },
  qtyContainer: { flexDirection: "row", alignItems: "center" },
  qtyBtn: {
    backgroundColor: "black",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9,
  },
  qtyText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  qtyNumber: { marginHorizontal: 8, fontSize: 16 },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
    marginBottom: 10,
  },
  totalLabel: { fontSize: 16, fontWeight: "600" },
  totalValue: { fontSize: 16, fontWeight: "bold" },
  checkoutBtn: {
    backgroundColor: "black",
    padding: 12,
    borderRadius: 6,
    alignItems: "center",
    marginBottom: 8,
  },
  checkoutText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  addCartBtn: {
    borderWidth: 1,
    borderColor: "orange",
    padding: 12,
    borderRadius: 6,
    alignItems: "center",
  },
  addCartText: { color: "orange", fontSize: 16, fontWeight: "600" },
});

