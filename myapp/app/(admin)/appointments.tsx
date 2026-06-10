import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { router } from "expo-router";

type Appointment = {
  id: string;
  userName: string;
  petName: string;
  date: string;
  time: string;
  location: string;
  status: "Pending" | "Approved" | "Rejected" | "Completed";
};

export default function AdminAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: "1",
      userName: "Kashish",
      petName: "Bruno",
      date: "June 10",
      time: "2:00 PM",
      location: "Toronto Shelter",
      status: "Pending",
    },
    {
      id: "2",
      userName: "Bac Nguyen",
      petName: "Luna",
      date: "June 12",
      time: "11:30 AM",
      location: "North York Pet Center",
      status: "Pending",
    },
  ]);

  const updateStatus = (id: string, status: Appointment["status"]) => {
    setAppointments((current) =>
      current.map((item) => (item.id === id ? { ...item, status } : item)),
    );
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.backText}>‹ Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Appointments</Text>

      <FlatList
        data={appointments}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              {item.userName} → {item.petName}
            </Text>

            <Text style={styles.status}>{item.status}</Text>

            <Text style={styles.info}>
              {item.date} • {item.time}
            </Text>
            <Text style={styles.location}>{item.location}</Text>

            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={() => updateStatus(item.id, "Approved")}
              >
                <Text style={styles.primaryText}>Approve</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.outlineButton}
                onPress={() => updateStatus(item.id, "Rejected")}
              >
                <Text style={styles.outlineText}>Reject</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.completeButton}
                onPress={() => updateStatus(item.id, "Completed")}
              >
                <Text style={styles.completeText}>Complete</Text>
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
    marginBottom: 12,
  },
  info: {
    color: "#2D3142",
    fontWeight: "600",
  },
  location: {
    color: "#999",
    marginTop: 4,
  },
  actions: {
    marginTop: 18,
    gap: 10,
  },
  primaryButton: {
    height: 44,
    backgroundColor: "#FF6B35",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  outlineButton: {
    height: 44,
    borderWidth: 1.5,
    borderColor: "#FF6B35",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  completeButton: {
    height: 44,
    backgroundColor: "#2D3142",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  primaryText: {
    color: "#fff",
    fontWeight: "700",
  },
  outlineText: {
    color: "#FF6B35",
    fontWeight: "700",
  },
  completeText: {
    color: "#fff",
    fontWeight: "700",
  },
});
