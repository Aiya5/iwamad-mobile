import { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";
import { router } from "expo-router";
import { FirebaseError } from "firebase/app";
import { signIn, signUp, authErrorMessage } from "../src/lib/auth";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(action: typeof signIn) {
    setError("");
    setBusy(true);
    try {
      await action(email, password);
      if (router.canGoBack()) {
        router.back();
      } else {
        router.replace("/account");
      }
    } catch (e) {
      setError(authErrorMessage(e instanceof FirebaseError ? e.code : ""));
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Pressable
        style={[styles.btn, busy && { opacity: 0.5 }]}
        disabled={busy}
        onPress={() => submit(signIn)}
      >
        <Text style={styles.btnText}>Sign in</Text>
      </Pressable>
      <Pressable
        style={[styles.btn, busy && { opacity: 0.5 }]}
        disabled={busy}
        onPress={() => submit(signUp)}
      >
        <Text style={styles.btnText}>Create account</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 100 },
  input: { borderWidth: 1, borderColor: "#e5e7eb", padding: 12, borderRadius: 8, marginBottom: 12, fontSize: 16 },
  error: { color: "red", marginBottom: 12 },
  btn: { backgroundColor: "#1d4ed8", padding: 14, borderRadius: 8, alignItems: "center", marginBottom: 12, minHeight: 44, justifyContent: "center" },
  btnText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});