import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Carousel from 'react-native-reanimated-carousel';

const { width, height } = Dimensions.get("screen");

export default function StartScreen({ navigation }) {

  const slides = [
    require("../assets/picture1.jpg"),
    require("../assets/picture3.jpg"),
    require("../assets/picture4.jpg"),
    require("../assets/picture7.jpg"),
    require("../assets/picture6.jpg"),
    require("../assets/picture9.jpg"),                               
    
  ];

  return (
    <View style={styles.container}>
      <Carousel
        width={width}
        height={height}
        data={slides}
        loop
        autoPlay
        scrollAnimationDuration={800}
        renderItem={({ item, index }) => (
          <ImageBackground
            key={index}
            source={item}
            style={styles.slide}
            resizeMode="cover"
          >
           
              <View style={styles.overlay}>
                <Text style={styles.title}>
                  <Text style={styles.titleInh}>Y</Text>UMMIES
                </Text>
                <Text style={styles.subtitle}>
                  Tasty Meals Delivered To Your Doorstep
                </Text>

                <TouchableOpacity
                  style={styles.button}
                  onPress={() => navigation.navigate('SignIn')}
                >
                  <Text style={styles.buttonText}>Get started</Text>
                </TouchableOpacity>
              </View>
            
          </ImageBackground>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  slide: {
    width: width,
    height: height,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    alignItems: 'center',
    flex: 1,
    justifyContent: "center",
    marginTop: 100,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fdfbfbff',
    marginTop: 300,
  },
  titleInh: {
    fontSize: 50,
    fontWeight: '900',
    color: 'red',
    fontStyle: 'italic',
    fontFamily: 'cursive',
  },
  subtitle: {
    fontSize: 20,
    color: '#070707ff',
    textAlign: 'center',
    fontWeight: '700',
    marginTop: 30,
  },
  button: {
    backgroundColor: '#ff6600',
    borderRadius: 10,
    width: '80%',
    marginTop: 40,
    padding: 10,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: "bold",
  },
});
