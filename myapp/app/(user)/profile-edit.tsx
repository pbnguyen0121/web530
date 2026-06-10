import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAuth } from "../../context/AuthContext";

const STORAGE_PREFIX = "userProfile_";

const defaultProfile = {
  housing: "Apartment",
  work: "Remote",
  preferredPet: "Dog or Cat",
};

type ProfileData = typeof defaultProfile;

export default function EditProfileScreen() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<ProfileData>(defaultProfile);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const raw = await AsyncStorage.getItem(`${STORAGE_PREFIX}${user.uid}`);
        if (raw) {
          const stored = JSON.parse(raw) as ProfileData;
          setProfile({
            housing: stored.housing || defaultProfile.housing,
            work: stored.work || defaultProfile.work,
            preferredPet: stored.preferredPet || defaultProfile.preferredPet,
          });
        }
      } catch (error) {
        console.warn("Failed to load profile data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [user]);

  const saveProfile = async () => {
    if (!user) {
      Alert.alert(
        "Unable to save",
        "Please sign in again to update your profile.",
      );
      return;
    }

    try {
      await AsyncStorage.setItem(
        `${STORAGE_PREFIX}${user.uid}`,
        JSON.stringify(profile),
      );
      Alert.alert(
        "Profile saved",
        "Your profile information has been updated.",
      );
      router.replace("/(user)/(tabs)/profile" as any);
    } catch (error) {
      console.warn("Failed to save profile data:", error);
      Alert.alert("Save failed", "Please try again.");
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading profile...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Edit Profile</Text>

      <View style={styles.field}>
        <Text style={styles.label}>Housing</Text>
        <TextInput
          style={styles.input}
          value={profile.housing}
          onChangeText={(value) =>
            setProfile((prev) => ({ ...prev, housing: value }))
          }
          placeholder="Apartment, House, Condo"
          placeholderTextColor="#B8B8B8"
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Work</Text>
        <TextInput
          style={styles.input}
          value={profile.work}
          onChangeText={(value) =>
            setProfile((prev) => ({ ...prev, work: value }))
          }
          placeholder="Remote, In-office, Hybrid"
          placeholderTextColor="#B8B8B8"
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Preferred Pet</Text>
        <TextInput
          style={styles.input}
          value={profile.preferredPet}
          onChangeText={(value) =>
            setProfile((prev) => ({ ...prev, preferredPet: value }))
          }
          placeholder="Dog, Cat, Dog or Cat"
          placeholderTextColor="#B8B8B8"
        />
      </View>

      <TouchableOpacity style={styles.saveButton} onPress={saveProfile}>
        <Text style={styles.saveText}>Save Changes</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.cancelButton}
        onPress={() => router.replace("/(user)/(tabs)/profile" as any)}
      >
        <Text style={styles.cancelText}>Cancel</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFAF5",
  },
  content: {
    padding: 20,
    paddingTop: 60,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFAF5",
  },
  loadingText: {
    color: "#777",
    fontSize: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#2D3142",
    marginBottom: 24,
  },
  field: {
    marginBottom: 20,
  },
  label: {
    color: "#777",
    fontWeight: "700",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: "#F1F1F1",
    color: "#2D3142",
    fontSize: 16,
  },
  saveButton: {
    height: 52,
    borderRadius: 14,
    backgroundColor: "#FF6B35",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  saveText: {
    color: "#fff",
    fontWeight: "700",
  },
  cancelButton: {
    height: 52,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: "#FF6B35",
    alignItems: "center",
    justifyContent: "center",
  },
  cancelText: {
    color: "#FF6B35",
    fontWeight: "700",
  },
});
