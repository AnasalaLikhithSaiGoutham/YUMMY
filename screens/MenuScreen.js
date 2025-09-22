import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const menuData = {
  Meals: [
    {
      id: "1",
      name: "Sambar rice",
      price: 80,
      quantity: 1,
      image:
        "https://www.kannammacooks.com/wp-content/uploads/sambar-sadam-made-with-brown-rice-recipe-1-3.jpg",
    },
    {
      id: "2",
      name: "Fried rice",
      price: 140,
      quantity: 1,
      image:
        "https://shwetainthekitchen.com/wp-content/uploads/2023/06/veg-fried-rice.jpg",
    },
    {
      id: "3",
      name: "Biriyani",
      price: 180,
      quantity: 1,
      image:
        "https://img.thecdn.in/402576/SKU-0084_0-1729338585754.jpg?width=600&format=webp",
    },
    {
      id: "4",
      name: "curd rice",
      price: 100,
      quantity: 1,
      image:
         "https://www.chefkunalkapur.com/wp-content/uploads/2023/05/DSC09411-scaled.jpg?v=1684031938",
    },
  ],
  Snacks: [
    {
      id: "1",
      name: "Puff",
      price: 130,
      quantity: 1,
      image:
       "https://mariasmenu.com/wp-content/uploads/Kerala-Egg-Puffs.png"
    },
  {
      id: "2",
      name: "Mirchi Bajji",
      price: 140,
      quantity: 1,
      image:
        "https://www.masalakorb.com/wp-content/uploads/2025/03/Mirchi-Bajji-Mirapakaya-Bajji-V1.jpg"
    },
    {
      id: "3",
      name: " Cake",
      price: 120,
      quantity: 1,
      image:
        "https://www.justbake.in/userfiles/premium-blackforst-pastry.jpg"
    },
    {
      id: "4",
      name: "Momos",
      price: 160,
      quantity: 1,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTrS0ivnCYvD5MnoAP32sqZKPKu60jYKlLqA&s"
    }
      ],

        Slides: [
    {
      id: "1",
      name: "Garlic Bread",
      price: 110,
      quantity: 1,
      image:
        "https://www.foodandwine.com/thmb/pxx49mdooRZWdYRsBFzygKIU4AE=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/parmesan-garlic-bread-FT-RECIPE0825-2c5ceae59ad34210886c4576e89617cd.jpg"
    },
    {
      id: "2",
      name: "Paneer Tikka",
      price: 140,
      quantity: 1,
      image:
        "https://t3.ftcdn.net/jpg/09/18/69/50/360_F_918695011_YceSCXNuiLByKET60lYk1NWJpdMs6k3I.jpg",
    },
    {
      id: "3",
      name: "Mozzarella Sticks",
      price: 150,
      quantity: 1,
      image:
        "https://static.toiimg.com/thumb/52446995.cms?imgsize=254669&width=800&height=800",
    },
    {
      id: "4",
      name: "Spring Rolls",
      price: 110,
      quantity: 1,
      image:
        "https://www.elmundoeats.com/wp-content/uploads/2024/02/Crispy-spring-rolls.jpg",
    },
  ],
  IceCreams: [
    {
      id: "1",
      name: "Scoops",
      price: 80,
      quantity: 1,
      image:
        "https://insanelygoodrecipes.com/wp-content/uploads/2022/10/Homemade-Sweet-Ice-Cream-with-Different-Flavors-1024x1024.jpg",
    },
    {
      id: "2",
      name: "Chocolate Cone",
      price: 90,
      quantity: 1,
      image:
        "https://foolproofliving.com/wp-content/uploads/2013/10/recipe-for-honey-chocolate-ice-cream.jpg",
    },
    {
      id: "3",
      name: "Kulfi",
      price: 80,
      quantity: 1,
      image:
        "https://thebigmansworld.com/wp-content/uploads/2022/07/kulfi-ice-cream-recipe.jpg",
    },
    {
      id: "4",
      name: "Fruit Salad",
      price: 100,
      quantity: 1,
      image:
         "https://static.vecteezy.com/system/resources/previews/017/603/208/large_2x/delicious-fruit-salad-with-ice-cream-fresh-fruits-and-nuts-topped-with-scoops-of-ice-cream-and-chocolate-free-photo.jpg",
    },
  ],
  Drinks: [
    {
      id: "1",
      name: "Soda",
      price: 80,
      quantity: 1,
      image:
        "https://img.freepik.com/premium-photo/soft-drinks-water-splashes-color-natural-black-background_1091270-9168.jpg?w=360",
    },
    {
      id: "2",
      name: "Monster Energy",
      price: 140,
      quantity: 1,
      image:
        "https://www.cokesolutions.com/content/cokesolutions/site/us/en/products/brands/monster-/monster-energy-.main-image.290-417.png",
    },
    {
      id: "3",
      name: "Soft Drinks Tins",
      price: 180,
      quantity: 1,
      image:
        "https://media.istockphoto.com/id/477567550/photo/ice-cold-beverages.jpg?s=612x612&w=0&k=20&c=tPwTzo3ntb-oUMcUQMeiUL5o3T09TqZwXbw6McWWSHo=",
    },
    {
      id: "4",
      name: "Soft Drinks Bottles",
      price: 100,
      quantity: 1,
      image:
         "https://thumbs.dreamstime.com/b/bottles-assorted-global-soft-drinks-poznan-poland-may-drink-market-dominated-brands-few-multinational-companies-founded-96282438.jpg",
    },
  ],
};

export default function MenuScreen({ navigation }) {
  const [selectedTab, setSelectedTab] = useState("Meals");
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);

  const toggleFavorite = (item) => {
    if (favorites.some((fav) => fav.id === item.id)) {
      setFavorites(favorites.filter((fav) => fav.id !== item.id));
    } else {
      setFavorites([...favorites, item]);
    }
  };

  const addToCart = (item) => {
    const existing = cart.find((c) => c.id === item.id);
    if (existing) {
      setCart(
        cart.map((c) =>
          c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        )
      );
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* Back Button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        {/* <Ionicons name="arrow-back" size={24} color="black" /> */}
      </TouchableOpacity>

      {/* Tabs */}
      <View style={styles.tabs}>
        {Object.keys(menuData).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.tab,
              selectedTab === tab && {
                borderBottomWidth: 2,
                borderBottomColor: "brown",
              },
            ]}
            onPress={() => setSelectedTab(tab)}
          >
            <Text
              style={{
                fontWeight: selectedTab === tab ? "bold" : "normal",
              }}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Items */}
      <FlatList
        data={menuData[selectedTab]}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() => navigation.navigate("FoodDetail", { item })}
          >
            <Image source={{ uri: item.image }} style={styles.image} />
            <TouchableOpacity
              style={styles.heart}
              onPress={() => toggleFavorite(item)}
            >
              <Ionicons
                name={
                  favorites.find((f) => f.id === item.id)
                    ? "heart"
                    : "heart-outline"
                }
                size={20}
                color="red"
              />
            </TouchableOpacity>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>₹{item.price}</Text>
            <TouchableOpacity
              style={styles.button}
              
            >
              <Text style={{ color: "#ffffffff" }}>Add to Cart</Text>
            </TouchableOpacity>
          </Pressable>
        )}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  backButton: {
    padding: 10,
  },
  tabs: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 10,
  },
  tab: {
    padding: 8,
  },
  card: {
    flex: 1,
    margin: 10,
    backgroundColor: "#f9f9f9",
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
    elevation: 3,
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 10,
  },
  heart: {
    position: "absolute",
    top: 10,
    right: 10,
    color: "red",
  },
  name: {
    marginTop: 8,
    fontWeight: "bold",
  },
  price: {
    color: "gray",
  },
  button: {
    marginTop: 6,
    backgroundColor: "black",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
});
