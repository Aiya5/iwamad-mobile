import { useState, useEffect } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { Redirect } from "expo-router";
import { useAuth } from "../src/context/AuthContext";
import { signOutUser } from "../src/lib/auth";
import { decodeTokenPayload } from "../src/lib/jwt";

export default function AccountScreen() {
  const { user, status } = useAuth();
  const [expiresIn, setExpiresIn] = useState<number | null>(null);

    useEffect(() => {
    if (user) {
      user.getIdToken().then((token: string) => { // <--- ИСПРАВЛЕНО ЗДЕСЬ
        const payload = decodeTokenPayload(token);
        setExpiresIn(Math.round((payload.exp * 1000 - Date.now()) / 60000));
      });
    }
  }, [user]);

  if (status === "loading") {
    return (
      <View style={styles.container}>
        <Text>Checking sign-in</Text>
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Signed in as {user.email}</Text>
      {expiresIn !== null && <Text style={styles.text}>Token expires in {expiresIn} min</Text>}
      <Pressable style={styles.btn} onPress={signOutUser}>
        <Text style={styles.btnText}>Sign out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 100 },
  text: { fontSize: 18, marginBottom: 16 },
  btn: { backgroundColor: "#b91c1c", padding: 14, borderRadius: 8, alignItems: "center", minHeight: 44, justifyContent: "center" },
  btnText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});