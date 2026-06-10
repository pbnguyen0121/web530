import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { router } from "expo-router";

type Application = {
  id: string;
  userName: string;
  petName: string;
  reason: string;
  housing: string;
  experience: string;
  status: "Under Review" | "Approved" | "Rejected";
};

export default function AdminApplications() {
  const [applications, setApplications] = useState<Application[]>([
    {
      id: "1",
      userName: "Kashish",
      petName: "Bruno",
      reason: "I want to give Bruno a safe and loving home.",
      housing: "Apartment",
      experience: "Beginner",
      status: "Under Review",
    },
    {
      id: "2",
      userName: "Bac Nguyen",
      petName: "Luna",
      reason: "I have experience taking care of cats.",
      housing: "House",
      experience: "Intermediate",
      status: "Under Review",
    },
  ]);

  const updateStatus = (id: string, status: Application["status"]) => {
    setApplications((current) =>
      current.map((item) => (item.id === id ? { ...item, status } : item)),
    );
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.backText}>‹ Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Applications</Text>

      <FlatList
        data={applications}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              {item.userName} → {item.petName}
            </Text>

            <Text style={styles.status}>{item.status}</Text>

            <Text style={styles.label}>Housing</Text>
            <Text style={styles.text}>{item.housing}</Text>

            <Text style={styles.label}>Pet Experience</Text>
            <Text style={styles.text}>{item.experience}</Text>

            <Text style={styles.label}>Reason</Text>
            <Text style={styles.text}>{item.reason}</Text>

            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.approveButton}
                onPress={() => updateStatus(item.id, "Approved")}
              >
                <Text style={styles.actionText}>Approve</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.rejectButton}
                onPress={() => updateStatus(item.id, "Rejected")}
              >
                <Text style={styles.rejectText}>Reject</Text>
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
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#2D3142",
  },
  status: {
    color: "#FF6B35",
    fontWeight: "700",
    marginTop: 6,
    marginBottom: 14,
  },
  label: {
    fontWeight: "700",
    color: "#2D3142",
    marginTop: 10,
  },
  text: {
    color: "#777",
    marginTop: 4,
  },
  actions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 18,
  },
  approveButton: {
    flex: 1,
    height: 44,
    backgroundColor: "#FF6B35",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  rejectButton: {
    flex: 1,
    height: 44,
    borderWidth: 1.5,
    borderColor: "#FF6B35",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  actionText: {
    color: "#fff",
    fontWeight: "700",
  },
  rejectText: {
    color: "#FF6B35",
    fontWeight: "700",
  },
});
