import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";

type Appointment = {
  id: string;
  petName: string;
  date: string;
  time: string;
  location: string;
  status: "Pending" | "Approved" | "Rejected" | "Completed";
};

const appointments: Appointment[] = [
  {
    id: "1",
    petName: "Bruno",
    date: "June 10",
    time: "2:00 PM",
    location: "Toronto Shelter",
    status: "Pending",
  },
  {
    id: "2",
    petName: "Luna",
    date: "June 12",
    time: "11:30 AM",
    location: "North York Pet Center",
    status: "Approved",
  },
];

export default function MyAppointmentsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Appointments</Text>
      <Text style={styles.subtitle}>View your pet visit bookings</Text>

      <FlatList
        data={appointments}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.petName}>{item.petName}</Text>

            <Text style={styles.info}>
              {item.date} • {item.time}
            </Text>

            <Text style={styles.location}>{item.location}</Text>

            <View style={styles.statusTag}>
              <Text style={styles.statusText}>{item.status}</Text>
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
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#2D3142",
  },
  subtitle: {
    color: "#999",
    marginTop: 6,
    marginBottom: 22,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
  },
  petName: {
    fontSize: 18,
    fontWeight: "800",
    color: "#2D3142",
  },
  info: {
    color: "#2D3142",
    fontWeight: "600",
    marginTop: 10,
  },
  location: {
    color: "#999",
    marginTop: 5,
    marginBottom: 12,
  },
  statusTag: {
    backgroundColor: "#FFE6DA",
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 18,
  },
  statusText: {
    color: "#FF6B35",
    fontWeight: "700",
    fontSize: 12,
  },
});
