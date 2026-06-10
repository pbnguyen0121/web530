import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import { signOut } from "firebase/auth";
import { auth } from "../../config/firebaseConfig";

export default function AdminDashboard() {
  const handleLogout = async () => {
    await signOut(auth);
    router.replace("/(auth)/role-selection");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>PawMatch Admin</Text>
      <Text style={styles.subtitle}>
        Manage pets, applications, and appointments.
      </Text>

      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push("/(admin)/manage-pets" as any)}
      >
        <Text style={styles.cardTitle}>Manage Pets</Text>
        <Text style={styles.cardText}>Add, edit, and delete pet records</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push("/(admin)/applications" as any)}
      >
        <Text style={styles.cardTitle}>Applications</Text>
        <Text style={styles.cardText}>Approve or reject adoption requests</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push("/(admin)/appointments" as any)}
      >
        <Text style={styles.cardTitle}>Appointments</Text>
        <Text style={styles.cardText}>
          Approve, reject, or complete bookings
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFAF5",
    padding: 24,
    paddingTop: 70,
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#2D3142",
  },
  subtitle: {
    fontSize: 15,
    color: "#999",
    marginTop: 6,
    marginBottom: 28,
  },
  card: {
    backgroundColor: "#fff",
    padding: 22,
    borderRadius: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2D3142",
  },
  cardText: {
    color: "#999",
    marginTop: 6,
  },
  logoutButton: {
    borderWidth: 1.5,
    borderColor: "#FF6B35",
    borderRadius: 14,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
  },
  logoutText: {
    color: "#FF6B35",
    fontWeight: "700",
  },
});
