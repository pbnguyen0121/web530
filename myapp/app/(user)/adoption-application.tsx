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

export default function AdoptionApplication() {
  const [reason, setReason] = useState("");
  const [time, setTime] = useState("");
  const [agreement, setAgreement] = useState("");

  const handleSubmit = () => {
    Keyboard.dismiss();
    if (!reason || !time || !agreement) {
      Alert.alert("Missing Information", "Please complete all fields.");
      return;
    }

    Alert.alert("Submitted", "Your application is under review.");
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

            <Text style={styles.title}>Adoption Application</Text>
            <Text style={styles.subtitle}>Pet: Bruno</Text>

            <TextInput
              style={styles.textArea}
              placeholder="Why do you want to adopt Bruno?"
              value={reason}
              onChangeText={setReason}
              multiline
              blurOnSubmit={true}
              onSubmitEditing={() => Keyboard.dismiss()}
            />

            <TextInput
              style={styles.textArea}
              placeholder="Do you have enough time to care for this pet?"
              value={time}
              onChangeText={setTime}
              multiline
              blurOnSubmit={true}
              onSubmitEditing={() => Keyboard.dismiss()}
            />

            <TextInput
              style={styles.textArea}
              placeholder="Do you agree to follow adoption rules?"
              value={agreement}
              onChangeText={setAgreement}
              multiline
              blurOnSubmit={true}
              onSubmitEditing={() => Keyboard.dismiss()}
            />

            <TouchableOpacity
              style={styles.button}
              onPress={() => {
                Keyboard.dismiss();
                handleSubmit();
              }}
            >
              <Text style={styles.buttonText}>Submit Application</Text>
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
  textArea: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    height: 110,
    marginBottom: 14,
    textAlignVertical: "top",
  },
  button: {
    backgroundColor: "#FF6B35",
    height: 52,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
  },
  buttonText: { color: "#fff", fontWeight: "700" },
});
