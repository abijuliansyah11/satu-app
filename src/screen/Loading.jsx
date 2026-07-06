import React, { useEffect, useRef } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  Animated 
} from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function Loading() {
  const navigation = useNavigation();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Animasi + pindah ke Login
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true
    }).start();

    setTimeout(() => {
      navigation.replace("Login");
    }, 2000);
  }, []);

  return (
    <View style={styles.container}>
      {/* ICON BIG */}
      <Animated.View style={{ opacity: fadeAnim, alignItems: "center" }}>
        <Text style={styles.icon}>🧥</Text>

        {/* TITLE */}
        <Text style={styles.title}>Fashion Boy's</Text>

        {/* SUBTITLE */}
        <Text style={styles.subtitle}>Modern Men's Style</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101622",
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    fontSize: 90,
    color: "#fff",
    marginBottom: 10,
  },
  title: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  subtitle: {
    marginTop: 6,
    color: "rgba(255,255,255,0.7)",
    fontSize: 16,
  },
});
