import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
} from "react-native";
import { router } from "expo-router";

type Pet = {
  id: string;
  name: string;
  type: string;
  age: string;
  breed: string;
  colour: string;
  behaviour: string;
  location: string;
  status: string;
  image: string;
};

const pets: Pet[] = [
  {
    id: "1",
    name: "Bruno",
    type: "Dog",
    age: "2 years",
    breed: "Golden Retriever",
    colour: "Brown",
    behaviour: "Friendly",
    location: "Toronto Shelter",
    status: "Available",
    image: "https://images.unsplash.com/photo-1552053831-71594a27632d",
  },
  {
    id: "2",
    name: "Luna",
    type: "Cat",
    age: "1 year",
    breed: "Domestic Short Hair",
    colour: "White",
    behaviour: "Calm",
    location: "North York Pet Center",
    status: "Available",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba",
  },
  {
    id: "3",
    name: "Max",
    type: "Dog",
    age: "4 years",
    breed: "Mixed Breed",
    colour: "Black",
    behaviour: "Playful",
    location: "Scarborough Rescue",
    status: "Pending",
    image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1",
  },
];

const filters = ["All", "Dog", "Cat", "Friendly", "Calm", "Playful"];

export default function HomeScreen() {
  const [searchText, setSearchText] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");

  const filteredPets = pets.filter((pet) => {
    const matchesSearch =
      pet.name.toLowerCase().includes(searchText.toLowerCase()) ||
      pet.breed.toLowerCase().includes(searchText.toLowerCase()) ||
      pet.location.toLowerCase().includes(searchText.toLowerCase());

    const matchesFilter =
      selectedFilter === "All" ||
      pet.type === selectedFilter ||
      pet.behaviour === selectedFilter;

    return matchesSearch && matchesFilter;
  });

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Find Your New Friend 🐾</Text>
      <Text style={styles.subheading}>Browse pets ready for adoption</Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Search by name, breed, or location"
        value={searchText}
        onChangeText={setSearchText}
      />

      <FlatList
        horizontal
        data={filters}
        keyExtractor={(item) => item}
        showsHorizontalScrollIndicator={false}
        style={styles.filterList}
        contentContainerStyle={styles.filterContent}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.filterChip,
              selectedFilter === item && styles.activeFilterChip,
            ]}
            onPress={() => setSelectedFilter(item)}
          >
            <Text
              style={[
                styles.filterText,
                selectedFilter === item && styles.activeFilterText,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        )}
      />

      <FlatList
        data={filteredPets}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.petList}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.petCard}
            onPress={() => router.push("/(user)/pet-details" as any)}
          >
            <Image source={{ uri: item.image }} style={styles.petImage} />

            <View style={styles.petContent}>
              <View style={styles.petHeader}>
                <Text style={styles.petName}>{item.name}</Text>
                <View style={styles.statusTag}>
                  <Text style={styles.statusText}>{item.status}</Text>
                </View>
              </View>

              <Text style={styles.petBreed}>{item.breed}</Text>
              <Text style={styles.petInfo}>
                {item.age} • {item.type} • {item.colour}
              </Text>
              <Text style={styles.petInfo}>
                {item.behaviour} • {item.location}
              </Text>

              <TouchableOpacity
                style={styles.viewButton}
                onPress={() => router.push("/(user)/pet-details" as any)}
              >
                <Text style={styles.viewButtonText}>View Details</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />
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
  heading: {
    fontSize: 28,
    fontWeight: "800",
    color: "#2D3142",
  },
  subheading: {
    color: "#999",
    marginTop: 6,
    marginBottom: 18,
  },
  searchInput: {
    backgroundColor: "#fff",
    height: 52,
    borderRadius: 16,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  filterContent: {
    alignItems: "center",
  },
  filterList: {
    height: 56,
    maxHeight: 56,
    marginBottom: 18,
    flexGrow: 0,
  },
  filterChip: {
    backgroundColor: "#fff",
    paddingHorizontal: 18,
    height: 42,
    borderRadius: 21,
    marginRight: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  activeFilterChip: {
    backgroundColor: "#FF6B35",
  },
  filterText: {
    color: "#777",
    fontWeight: "600",
  },
  activeFilterText: {
    color: "#fff",
  },
  petList: {
    paddingBottom: 30,
  },
  petCard: {
    backgroundColor: "#fff",
    borderRadius: 22,
    marginBottom: 18,
    overflow: "hidden",
  },
  petImage: {
    width: "100%",
    height: 190,
  },
  petContent: {
    padding: 16,
  },
  petHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  petName: {
    fontSize: 22,
    fontWeight: "800",
    color: "#2D3142",
  },
  statusTag: {
    backgroundColor: "#FFE6DA",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 18,
  },
  statusText: {
    color: "#FF6B35",
    fontWeight: "700",
    fontSize: 12,
  },
  petBreed: {
    color: "#999",
    marginTop: 4,
    marginBottom: 8,
  },
  petInfo: {
    color: "#777",
    marginTop: 3,
  },
  viewButton: {
    backgroundColor: "#FF6B35",
    height: 46,
    borderRadius: 14,
    marginTop: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  viewButtonText: {
    color: "#fff",
    fontWeight: "700",
  },
});
