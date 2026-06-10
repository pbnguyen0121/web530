import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";

type Application = {
  id: string;
  petName: string;
  submittedDate: string;
  status: "Under Review" | "Approved" | "Rejected";
};

const applications: Application[] = [
  {
    id: "1",
    petName: "Bruno",
    submittedDate: "June 10",
    status: "Under Review",
  },
  {
    id: "2",
    petName: "Luna",
    submittedDate: "June 8",
    status: "Approved",
  },
  {
    id: "3",
    petName: "Max",
    submittedDate: "June 5",
    status: "Rejected",
  },
];

export default function MyApplicationsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Applications</Text>
      <Text style={styles.subtitle}>Track your adoption requests</Text>

      <FlatList
        data={applications}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View>
              <Text style={styles.petName}>{item.petName}</Text>
              <Text style={styles.date}>Submitted: {item.submittedDate}</Text>
            </View>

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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  petName: {
    fontSize: 18,
    fontWeight: "800",
    color: "#2D3142",
  },
  date: {
    color: "#999",
    marginTop: 5,
  },
  statusTag: {
    backgroundColor: "#FFE6DA",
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
