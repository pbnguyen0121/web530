import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { router } from "expo-router";

export default function RoleSelection() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/logo.png")}
        style={styles.logo}
      />

      <Text style={styles.appName}>PawMatch</Text>
      <Text style={styles.tagline}>Find your perfect companion</Text>

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => router.push("/(auth)/login")}
      >
        <Text style={styles.primaryButtonText}>Continue as User</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => router.push("/(auth)/admin-login")}
      >
        <Text style={styles.secondaryButtonText}>Admin Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFAF5",
    justifyContent: "center",
    alignItems: "center",
    padding: 28,
  },
  logo: {
    width: 90,
    height: 90,
    marginBottom: 12,
  },
  appName: {
    fontSize: 34,
    fontWeight: "800",
    color: "#FF6B35",
  },
  tagline: {
    color: "#999",
    marginBottom: 50,
  },
  primaryButton: {
    width: "100%",
    height: 56,
    backgroundColor: "#FF6B35",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
  },
  primaryButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  secondaryButton: {
    width: "100%",
    height: 56,
    borderWidth: 1.5,
    borderColor: "#FF6B35",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  secondaryButtonText: {
    color: "#FF6B35",
    fontWeight: "700",
  },
});
