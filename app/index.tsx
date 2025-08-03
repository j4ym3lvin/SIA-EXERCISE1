import React, { useState } from "react";
import { Text, View, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";

export default function Index() {
const [name, setName] = useState("");
const [age, setAge] = useState("");
const [address, setAddress] = useState("");

const clearForm = () => {
  setName("");
  setAge("");
  setAddress("");
};

const handleSubmit = () => {
  console.log("Name:", name);
  console.log("Age:", age);
  console.log("Address:", address);
  Alert.alert("Submitted", `Name: ${name}\nAge: ${age}\nAddress: ${address}`);
  clearForm(); // Clear inputs after submission
};

const handleCancel = () => {
  clearForm(); // Clear inputs on cancel
};
  return (
    <View style={styles.main}>
      <View style={styles.cont1}>
        <View style={styles.flex}>
          <Text style={styles.label}>Name:</Text>
          <TextInput
            placeholder="Enter name"
            style={styles.input}
            value={name}
            onChangeText={setName}
          />
        </View>

        <View style={styles.flex}>
          <Text style={styles.label}>Age:</Text>
          <TextInput
            placeholder="Enter age"
            style={styles.input}
            value={age}
            onChangeText={setAge}
            keyboardType="numeric"
          />
        </View>

        <View style={styles.flex}>
          <Text style={styles.label}>Address:</Text>
          <TextInput
            placeholder="Enter address"
            style={styles.input}
            value={address}
            onChangeText={setAddress}
          />
        </View>

        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <TouchableOpacity style={styles.submit} onPress={handleSubmit}>
            <Text style={{ color: "white" }}>Submit</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancel} onPress={handleCancel}>
            <Text style={{ color: "white" }}>Cancel</Text>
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

  submit: {
    backgroundColor: "#4CAF50",
    padding: 10,
    borderRadius: 5,
    width: "48%",
    alignItems: "center",
  },

  cancel: {
    backgroundColor: "#f44336",
    padding: 10,
    borderRadius: 5,
    width: "48%",
    alignItems: "center",
  },
});
