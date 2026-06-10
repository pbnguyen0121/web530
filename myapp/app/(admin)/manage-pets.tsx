import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  FlatList,
  Alert,
} from "react-native";
import { router } from "expo-router";

type Pet = {
  id: string;
  name: string;
  type: string;
  age: string;
  colour: string;
  behaviour: string;
  location: string;
  status: string;
};

export default function ManagePets() {
  const [pets, setPets] = useState<Pet[]>([
    {
      id: "1",
      name: "Bruno",
      type: "Dog",
      age: "2 years",
      colour: "Brown",
      behaviour: "Friendly",
      location: "Toronto Shelter",
      status: "Available",
    },
  ]);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [age, setAge] = useState("");
  const [colour, setColour] = useState("");
  const [behaviour, setBehaviour] = useState("");
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState("Available");

  const clearForm = () => {
    setEditingId(null);
    setName("");
    setType("");
    setAge("");
    setColour("");
    setBehaviour("");
    setLocation("");
    setStatus("Available");
  };

  const handleSave = () => {
    if (!name || !type || !age || !location) {
      Alert.alert("Error", "Please fill name, type, age, and location.");
      return;
    }

    if (editingId) {
      setPets((currentPets) =>
        currentPets.map((pet) =>
          pet.id === editingId
            ? { ...pet, name, type, age, colour, behaviour, location, status }
            : pet,
        ),
      );
    } else {
      const newPet: Pet = {
        id: Date.now().toString(),
        name,
        type,
        age,
        colour,
        behaviour,
        location,
        status,
      };

      setPets((currentPets) => [newPet, ...currentPets]);
    }

    clearForm();
  };

  const handleEdit = (pet: Pet) => {
    setEditingId(pet.id);
    setName(pet.name);
    setType(pet.type);
    setAge(pet.age);
    setColour(pet.colour);
    setBehaviour(pet.behaviour);
    setLocation(pet.location);
    setStatus(pet.status);
  };

  const handleDelete = (id: string) => {
    setPets((currentPets) => currentPets.filter((pet) => pet.id !== id));
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.backText}>‹ Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Manage Pets</Text>

      <View style={styles.formCard}>
        <Text style={styles.formTitle}>
          {editingId ? "Edit Pet" : "Add New Pet"}
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Pet Name"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Type"
          value={type}
          onChangeText={setType}
        />
        <TextInput
          style={styles.input}
          placeholder="Age"
          value={age}
          onChangeText={setAge}
        />
        <TextInput
          style={styles.input}
          placeholder="Colour"
          value={colour}
          onChangeText={setColour}
        />
        <TextInput
          style={styles.input}
          placeholder="Behaviour"
          value={behaviour}
          onChangeText={setBehaviour}
        />
        <TextInput
          style={styles.input}
          placeholder="Location"
          value={location}
          onChangeText={setLocation}
        />
        <TextInput
          style={styles.input}
          placeholder="Status"
          value={status}
          onChangeText={setStatus}
        />

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>
            {editingId ? "Update Pet" : "Add Pet"}
          </Text>
        </TouchableOpacity>

        {editingId && (
          <TouchableOpacity style={styles.cancelButton} onPress={clearForm}>
            <Text style={styles.cancelText}>Cancel Edit</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={pets}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.petCard}>
            <View>
              <Text style={styles.petName}>{item.name}</Text>
              <Text style={styles.petInfo}>
                {item.type} • {item.age} • {item.status}
              </Text>
              <Text style={styles.petInfo}>{item.location}</Text>
            </View>

            <View style={styles.actions}>
              <TouchableOpacity onPress={() => handleEdit(item)}>
                <Text style={styles.editText}>Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => handleDelete(item.id)}>
                <Text style={styles.deleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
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
  backText: {
    color: "#FF6B35",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#2D3142",
    marginBottom: 18,
  },
  formCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 18,
    marginBottom: 18,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2D3142",
    marginBottom: 12,
  },
  input: {
    height: 46,
    borderWidth: 1.3,
    borderColor: "#E8E8E8",
    borderRadius: 12,
    paddingHorizontal: 14,
    marginBottom: 10,
    backgroundColor: "#FAFAFA",
  },
  saveButton: {
    backgroundColor: "#FF6B35",
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  saveButtonText: {
    color: "#fff",
    fontWeight: "700",
  },
  cancelButton: {
    alignItems: "center",
    marginTop: 12,
  },
  cancelText: {
    color: "#999",
    fontWeight: "600",
  },
  petCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  petName: {
    fontSize: 17,
    fontWeight: "700",
    color: "#2D3142",
  },
  petInfo: {
    color: "#999",
    marginTop: 4,
  },
  actions: {
    alignItems: "flex-end",
    gap: 10,
  },
  editText: {
    color: "#FF6B35",
    fontWeight: "700",
  },
  deleteText: {
    color: "#D9534F",
    fontWeight: "700",
  },
});
