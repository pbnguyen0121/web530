import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { router } from "expo-router";

export default function PetDetails() {
  const petName = "Bruno";

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.backText}>‹ Back</Text>
      </TouchableOpacity>

      <Image
        source={{
          uri: "https://images.unsplash.com/photo-1552053831-71594a27632d",
        }}
        style={styles.image}
      />

      <Text style={styles.name}>{petName}</Text>
      <Text style={styles.breed}>Golden Retriever</Text>

      <View style={styles.tag}>
        <Text style={styles.tagText}>Available</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.info}>Age: 2 years</Text>
        <Text style={styles.info}>Colour: Brown</Text>
        <Text style={styles.info}>Behaviour: Friendly, Calm</Text>
        <Text style={styles.info}>Location: Toronto Shelter</Text>
      </View>

      <Text style={styles.description}>
        Bruno is a gentle and friendly dog looking for a loving home.
      </Text>

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => router.push("/(user)/adoption-application" as any)}
      >
        <Text style={styles.primaryText}>Apply for Adoption</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => router.push("/(user)/book-appointment" as any)}
      >
        <Text style={styles.secondaryText}>Book Appointment</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFAF5",
    padding: 20,
    paddingTop: 60,
  },
  backText: { color: "#FF6B35", fontWeight: "700", marginBottom: 16 },
  image: { width: "100%", height: 250, borderRadius: 24, marginBottom: 20 },
  name: { fontSize: 30, fontWeight: "800", color: "#2D3142" },
  breed: { color: "#999", marginTop: 4 },
  tag: {
    backgroundColor: "#FFE6DA",
    alignSelf: "flex-start",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 12,
  },
  tagText: { color: "#FF6B35", fontWeight: "700" },
  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 18,
    marginTop: 18,
  },
  info: { color: "#555", marginBottom: 8 },
  description: { color: "#777", marginVertical: 20, lineHeight: 22 },
  primaryButton: {
    backgroundColor: "#FF6B35",
    height: 52,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  primaryText: { color: "#fff", fontWeight: "700" },
  secondaryButton: {
    borderWidth: 1.5,
    borderColor: "#FF6B35",
    height: 52,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  secondaryText: { color: "#FF6B35", fontWeight: "700" },
});
