import React from "react";
import {
  View,
  Text,
  ScrollView,
  Alert,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import UserCard from "./components/UserCard";

interface User {
  id: number;
  name: string;
  role: string;
}

export default function Index() {
  // Sample user data
  const users: User[] = [
    { id: 1, name: "Alice Johnson", role: "Software Engineer" },
    { id: 2, name: "Bob Smith", role: "Product Manager" },
    { id: 3, name: "Carol White", role: "UX Designer" },
    { id: 4, name: "David Brown", role: "Data Scientist" },
    { id: 5, name: "Emma Davis", role: "DevOps Engineer" },
  ];

  // Handle button press to show user details
  const handleViewDetails = (name: string, role: string) => {
    Alert.alert(
      "User Details",
      `Name: ${name}\nRole: ${role}`,
      [{ text: "OK", onPress: () => {} }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>User Information</Text>
      </View>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {users.map((user) => (
          <UserCard
            key={user.id}
            name={user.name}
            role={user.role}
            onViewDetails={handleViewDetails}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fc",
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderBottomColor: "#e8ecf1",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1a1a2e",
    letterSpacing: -0.5,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
});
