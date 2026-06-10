import React, { useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  ScrollView,
  TouchableWithoutFeedback,
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Platform,
} from "react-native";
import { router } from "expo-router";

export default function BookAppointment() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const handleBook = () => {
    Keyboard.dismiss();
    if (!date || !time) {
      Alert.alert("Missing Information", "Please enter date and time.");
      return;
    }

    Alert.alert("Requested", "Your appointment request has been submitted.");
    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={{
            padding: 20,
            paddingTop: 60,
            paddingBottom: 120,
          }}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
        >
          <View>
            <TouchableOpacity onPress={() => router.back()}>
              <Text style={styles.backText}>‹ Back</Text>
            </TouchableOpacity>

            <Text style={styles.title}>Book Appointment</Text>
            <Text style={styles.subtitle}>Pet: Bruno</Text>

            <View style={styles.card}>
              <Text style={styles.label}>Location</Text>
              <Text style={styles.location}>Toronto Shelter</Text>
            </View>

            <TextInput
              style={styles.input}
              placeholder="Date example: June 10"
              value={date}
              onChangeText={setDate}
              returnKeyType="done"
              onSubmitEditing={() => Keyboard.dismiss()}
            />

            <TextInput
              style={styles.input}
              placeholder="Time example: 2:00 PM"
              value={time}
              onChangeText={setTime}
              returnKeyType="done"
              onSubmitEditing={() => Keyboard.dismiss()}
            />

            <TouchableOpacity
              style={styles.button}
              onPress={() => {
                Keyboard.dismiss();
                handleBook();
              }}
            >
              <Text style={styles.buttonText}>Request Appointment</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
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
  title: { fontSize: 28, fontWeight: "800", color: "#2D3142" },
  subtitle: { color: "#999", marginTop: 6, marginBottom: 20 },
  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 18,
    marginBottom: 18,
  },
  label: { fontWeight: "700", color: "#2D3142" },
  location: { color: "#999", marginTop: 6 },
  input: {
    backgroundColor: "#fff",
    height: 52,
    borderRadius: 14,
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  button: {
    backgroundColor: "#FF6B35",
    height: 52,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "700" },
});
