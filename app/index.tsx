
import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

const SERVER_URL = "https://bsit-4b-classmanagement-server.vercel.app/users"


export default function Index() {

  const [lastName, setlastName] = useState(``);
  const [firstName, setfirstName] = useState(``);
  const [section, setSection] = useState(``);
  const [status, setStatus] = useState(``);
  const [message, setMessage] = useState(``);
  const[locallastName, setlocallastName] = useState(``);
  const[localfirstName, setlocalfirstName] = useState(``);
  const[localsection, setlocalsection] = useState(``);
  const[localstatus, setlocalstatus] = useState(``);
  const[localmessage, setlocalMessage] = useState(``);

  const handlePresent = async()=> {
    setMessage("Submitting Present Attendance");
    setlocallastName(lastName);
    setlocalfirstName(firstName);
    setlocalsection(section);
    setlocalstatus("Present")

    try{
      const response = await fetch(SERVER_URL, {
      method: "POST",
      headers: {
        "Content-Type" : "application/json",
      },
      body: JSON.stringify({
        lastName : lastName,
        firstName : firstName,
        section : section,
        status : "Present",
      }),
      });

      if (!response.ok) {
        throw new Error("Network response not ok")
      }

      const result = await response.json();
      setMessage("Attendance Submitted Successfully");
      setfirstName("");
      setlastName("");
      setSection("");
    }
    catch(error){
      console.error("Failed to submit Attendance", error);

    }

  };

  const handleAbsent = async()=> {
    setMessage("Submitting Absent Attendance");
    setlocallastName(lastName);
    setlocalfirstName(firstName);
    setlocalsection(section);
    setlocalstatus("Absent");
    try{
      const response = await fetch(SERVER_URL, {
      method: "POST",
      headers: {
        "Content-Type" : "application/json",
      },
      body: JSON.stringify({
        lastName : lastName,
        firstName : firstName,
        section : section,
        status : "Absent",
      }),
      });

      if (!response.ok) {
        throw new Error("Network response not ok")
      }

      const result = await response.json();
      setMessage("Attendance Submitted Successfully");
      setfirstName("");
      setlastName("");
      setSection("");

    }
    catch(error){
      console.error("Failed to submit Attendance", error);

    }

    
  };

  return (
    <View
      style={styles.main}
    >
      <View
        style={styles.cont1}
      >
        <View style={styles.flex}>
          <Text style={styles.label}>LastName:</Text>
          <TextInput
            value={lastName}
            onChangeText={setlastName}
            placeholder="Enter your lastname here"
            style={styles.input}
          />
        </View>

        <View style={styles.flex}>
          <Text style={styles.label}>FirstName:</Text>
          <TextInput
            value={firstName}
            onChangeText={setfirstName}
            placeholder="Enter your first name here"
            style={styles.input}
          />
        </View>

        <View style={styles.flex}>
          <Text style={styles.label}>Section:</Text>
          <TextInput
            value={section}
            onChangeText={setSection}
            placeholder="Enter your section here"
            style={styles.input}
          />
        </View>
        <Text>{
          `Lastname: ${locallastName}, Firstname: ${localfirstName}, section: ${localsection} is status:${localstatus} `}</Text>


        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <TouchableOpacity onPress={handlePresent}
            style={styles.submit}
          >
            <Text style={{ color: "white" }}>Present</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleAbsent}
            style={styles.cancel}
          >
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
    backgroundColor: "#FAF7F3",
  },
  
  cont1: {
    width: "50%",
    padding: 20,
    backgroundColor: "#ffffffff",
    borderRadius: 10,
    elevation: 5,
  },

  flex: {
    flexDirection: "row",
  },

  label: {
    alignContent: "center",
    paddingRight: 10,
  },

  input: {
    width: "90%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },

  submit: {
    backgroundColor: "#f12708ff",
    padding: 10,
    borderRadius: 5,
    width: "48%",
    alignItems: "center",
  },

  cancel: {
    backgroundColor: "#0627e0ff",
    padding: 10,
    borderRadius: 5,
    width: "48%",
    alignItems: "center",
  }

})