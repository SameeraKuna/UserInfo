import React from "react";
import { View, Text, TouchableOpacity, Alert, StyleSheet } from "react-native";

interface UserCardProps {
  name: string;
  role: string;
  onViewDetails: (name: string, role: string) => void;
}

const UserCard: React.FC<UserCardProps> = ({ name, role, onViewDetails }) => {
  const handlePress = () => {
    onViewDetails(name, role);
  };

  return (
    <View style={styles.card}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.role}>{role}</Text>
      <TouchableOpacity style={styles.button} onPress={handlePress}>
        <Text style={styles.buttonText}>View Details</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 0,
    shadowColor: "#1a1a2e",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },
  name: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1a1a2e",
    marginBottom: 8,
  },
  role: {
    fontSize: 14,
    color: "#5a6c7d",
    marginBottom: 12,
    fontWeight: "500",
  },
  button: {
    backgroundColor: "#4a90e2",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "700",
  },
});

export default UserCard;
