import React, { useState } from "react";
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function Index() {
  const [lastName, setLastName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [section, setSection] = useState("");
  const [message, setMessage] = useState("");

  const [localLastName, setLocalLastName] = useState("");
  const [localFirstName, setLocalFirstName] = useState("");
  const [localSection, setLocalSection] = useState("");
  const [localStatus, setLocalStatus] = useState("");

  const clearForm = () => {
    setLastName("");
    setFirstName("");
    setSection("");
  };

  const handlePresent = () => {
    setMessage("Submitting Present Attendance");
    setLocalLastName(lastName);
    setLocalFirstName(firstName);
    setLocalSection(section);
    setLocalStatus("Present");
    clearForm();
  };

  const handleAbsent = () => {
    setMessage("Submitting Absent Attendance");
    setLocalLastName(lastName);
    setLocalFirstName(firstName);
    setLocalSection(section);
    setLocalStatus("Absent");
    clearForm();
  };

  return (
    <View style={styles.main}>
      <View style={styles.cont1}>
        <View style={styles.flex}>
          <Text style={styles.label}>Last Name:</Text>
          <TextInput
            placeholder="Enter Last Name"
            style={styles.input}
            value={lastName}
            onChangeText={setLastName}
          />
        </View>

        <View style={styles.flex}>
          <Text style={styles.label}>First Name:</Text>
          <TextInput
            placeholder="Enter First Name"
            style={styles.input}
            value={firstName}
            onChangeText={setFirstName}
          />
        </View>

        <View style={styles.flex}>
          <Text style={styles.label}>Section:</Text>
          <TextInput
            placeholder="Enter Section"
            style={styles.input}
            value={section}
            onChangeText={setSection}
          />
        </View>

        {/* ✅ Show message if set */}
        {message !== "" && (
          <Text style={{ marginVertical: 10, color: "#555" }}>{message}</Text>
        )}

        {/* ✅ Show submitted info */}
        {localLastName !== "" &&
          localFirstName !== "" &&
          localSection !== "" &&
          localStatus !== "" && (
            <Text style={{ marginBottom: 10, fontWeight: "bold" }}>
              Last Name: {localLastName}, First Name: {localFirstName} from
              Section: {localSection} is {localStatus}
            </Text>
          )}

        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <TouchableOpacity style={styles.Present} onPress={handlePresent}>
            <Text style={{ color: "white" }}>Present</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.Absent} onPress={handleAbsent}>
            <Text style={{ color: "white" }}>Absent</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
  },
  cont1: {
    width: "80%",
    padding: 20,
    backgroundColor: "white",
    borderRadius: 10,
    elevation: 5,
  },
  flex: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  label: {
    width: 70,
    fontWeight: "bold",
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10,
  },
  Present: {
    backgroundColor: "#4CAF50",
    padding: 10,
    borderRadius: 5,
    width: "48%",
    alignItems: "center",
  },
  Absent: {
    backgroundColor: "#f44336",
    padding: 10,
    borderRadius: 5,
    width: "48%",
    alignItems: "center",
  },
});
