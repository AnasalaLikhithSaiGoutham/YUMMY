import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

import StartScreen from "./screens/StartScren";
import SignUPScreen from "./screens/SignUpScreen";
import SignInScreenOne from "./screens/SignInScreenOne";
import HomeScreen from "./screens/HomeScreen";
import MenuScreen from "./screens/MenuScreen";
import YourOrderScreen from "./screens/YourOrderScreen";
import FoodDetailScreen from "./screens/FoodDetailScreen";
import DeliveryAddressScreen from "./screens/DeliveryAdressScreen";
import OrderSummary from "./screens/OrderSummary";
import PaymentScreen from "./screens/PaymentScreen";

export default function App() {   
  return (
    <NavigationContainer>
  cc       <Stack.Navigator initialRouteName="Start">
        <Stack.Screen name="Start" component={StartScreen} />
        <Stack.Screen name="SignIn" component={SignInScreenOne} options={{
          title: "Yummy"
        }} />
        <Stack.Screen name="SignUp" component={SignUPScreen} options={{
          title: "Yummy"
        }} />
        <Stack.Screen name="Home" component={HomeScreen} options={{
          headerShown: false
        }} />
        <Stack.Screen name="Menu" component={MenuScreen} options={{
          title: "Menu"
        }} />
        <Stack.Screen name="YourOrder" component={YourOrderScreen} options={{
          title: "Your Order"
        }} />
        <Stack.Screen name="FoodDetail" component={FoodDetailScreen} options={{
          title: "Food Detail"
        }} />
        <Stack.Screen name="DeliveryAddress" component={DeliveryAddressScreen} options={{
          title: "Delivery Address"
        }} />
        <Stack.Screen name="Order Summary" component={OrderSummary} options={{
          title: "Order Summary"
        }} />
        <Stack.Screen name="Payment" component={PaymentScreen} options={{
          title: "Payment"
        }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
 