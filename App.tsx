import { ethers } from "ethers";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SEPOLIA_RPC } from "./constants";

export default function App() {
  const [address, setAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState<string | null>(null);

  const connectWallet = async () => {
    try {
      const provider = new ethers.JsonRpcProvider(SEPOLIA_RPC);

      const walletAddress = "0xD423230A2D308C4e83F3e5b6c020f47AA9787D02";

      // fetch balance
      const rawBalance = await provider.getBalance(walletAddress);
      const formattedBalance = ethers.formatEther(rawBalance);

      setAddress(walletAddress);
      setBalance(formattedBalance);
    } catch (error) {
      console.error("Error connecting wallet:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Web3 Wallet</Text>

      <TouchableOpacity style={styles.button} onPress={connectWallet}>
        <Text style={styles.buttonText}>
          {address ? "Waller Connected ✅" : "Connect Wallet"}
        </Text>
      </TouchableOpacity>

      {address && (
        <View style={styles.infoBox}>
          <Text style={styles.label}>Address:</Text>
          <Text style={styles.value} numberOfLines={1} ellipsizeMode="middle">
            {address}
          </Text>

          <Text style={styles.label}>Sepolia ETH Balance</Text>
          <Text style={styles.value}>{balance} ETH</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a1a2e",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#e0e0e0",
    marginBottom: 40,
  },
  button: {
    backgroundColor: "#4f46e5",
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 12,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  infoBox: {
    marginTop: 32,
    backgroundColor: "#16213e",
    borderRadius: 16,
    padding: 20,
    width: "100%",
  },
  label: {
    color: "#888",
    fontSize: 12,
    marginTop: 12,
    textTransform: "uppercase",
  },
  value: {
    color: "#e0e0e0",
    fontSize: 15,
    marginTop: 4,
    fontWeight: "500",
  },
});
