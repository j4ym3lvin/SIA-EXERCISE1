import React, { useState } from "react";
import { Text, View, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";

export default function Index() {
const [lastName, setlastName] = useState("");
const [firstName, setfirstName] = useState("");
const [section, setsection] = useState("");
const [status, setstatus] = useState(``);
const [message, setMessage] = useState(``);
const [locallastName, setLocalLastName] = useState('');
const [localfirstName, setLocalFirstName] = useState('');
const [localsection, setLocalSection] = useState('');
const [localstatus, setLocalStatus] = useState('');
const [localmessage, setLocalmessage] = useState('');




const clearForm = () => {
  setlastName("");
  setfirstName("");
  setsection("");
};

const handlePresent = async () => {
  setMessage('Submitting Present Attendance');
  setLocalLastName (lastName);
  setLocalFirstName (firstName);
  setLocalSection (section);
  setLocalStatus ("Present");

  clearForm(); 
  try{

  }
  catch(error){

  }
};

const handleLate = () => {
  setMessage('Submitting Absent Attendance');
  setLocalLastName (lastName);
  setLocalFirstName (firstName);
  setLocalSection (section);
  setLocalStatus ("Absent");
  
  clearForm();
  try{

  }
  catch(error){
    
  }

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
            onChangeText={setlastName}
          />
        </View>

        <View style={styles.flex}>
          <Text style={styles.label}>First Name:</Text>
          <TextInput
            placeholder="Enter First Name"
            style={styles.input}
            value={firstName}
            onChangeText={setfirstName}
            keyboardType="numeric"
          />
        </View>

        <View style={styles.flex}>
          <Text style={styles.label}>Section:</Text>
          <TextInput
            placeholder="Enter Section"
            style={styles.input}
            value={section}
            onChangeText={setsection}
          />
        </View>

        <text>`Last Name: ${locallastName} First Name ${localfirstName} from Section: ${localsection} is ${localstatus}`</text>

        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <TouchableOpacity style={styles.Present} onPress={handlePresent}>
            <Text style={{ color: "white" }}>Present</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.Late} onPress={handleLate}>
            <Text style={{ color: "white" }}>Late</Text>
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

  Late: {
    backgroundColor: "#f44336",
    padding: 10,
    borderRadius: 5,
    width: "48%",
    alignItems: "center",
  },
});
