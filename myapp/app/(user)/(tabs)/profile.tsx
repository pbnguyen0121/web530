import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { signOut } from "firebase/auth";
import { auth } from "../../../config/firebaseConfig";
import { useAuth } from "../../../context/AuthContext";

const STORAGE_PREFIX = "userProfile_";
const defaultProfile = {
  housing: "Apartment",
  work: "Remote",
  preferredPet: "Dog or Cat",
};

type ProfileData = typeof defaultProfile;

export default function ProfileScreen() {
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

  const handleLogout = async () => {
    await signOut(auth);
    router.replace("/(auth)/role-selection");
  };

  const handleEdit = () => {
    router.push("/(user)/profile-edit" as any);
  };

  const displayName = user?.displayName || "Adopter";
  const email = user?.email || "No email provided";

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.subtitle}>Your adopter information</Text>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {displayName.charAt(0).toUpperCase()}
          </Text>
        </View>

        <Text style={styles.name}>{displayName}</Text>
        <Text style={styles.email}>{email}</Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.sectionTitle}>Background Profile</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Housing</Text>
          <Text style={styles.value}>{profile.housing}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Work</Text>
          <Text style={styles.value}>{profile.work}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Preferred Pet</Text>
          <Text style={styles.value}>{profile.preferredPet}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.editButton} onPress={handleEdit}>
        <Text style={styles.editText}>Edit Profile</Text>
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
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#2D3142",
  },
  subtitle: {
    color: "#999",
    marginTop: 6,
    marginBottom: 24,
  },
  profileCard: {
    backgroundColor: "#fff",
    borderRadius: 22,
    padding: 22,
    alignItems: "center",
    marginBottom: 18,
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: "#FFE6DA",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
  },
  avatarText: {
    fontSize: 28,
    fontWeight: "800",
    color: "#FF6B35",
  },
  name: {
    fontSize: 20,
    fontWeight: "800",
    color: "#2D3142",
  },
  email: {
    color: "#999",
    marginTop: 5,
  },
  infoCard: {
    backgroundColor: "#fff",
    borderRadius: 22,
    padding: 20,
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#2D3142",
    marginBottom: 14,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F1F1",
  },
  label: {
    color: "#777",
    fontWeight: "600",
  },
  value: {
    color: "#2D3142",
    fontWeight: "700",
  },
  editButton: {
    height: 52,
    borderRadius: 14,
    backgroundColor: "#FF6B35",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  editText: {
    color: "#fff",
    fontWeight: "700",
  },
  logoutButton: {
    height: 52,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: "#FF6B35",
    alignItems: "center",
    justifyContent: "center",
  },
  logoutText: {
    color: "#FF6B35",
    fontWeight: "700",
  },
});
