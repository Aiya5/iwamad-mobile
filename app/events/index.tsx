import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useEvents } from "../../src/hooks/useEvents";
import { EventRow } from "../../src/components/EventRow";
import { useSavedIds } from "../../src/hooks/useSavedIds";

// 1. Вынесли функцию наружу, чтобы она не пересоздавалась при каждом рендере
function openEvent(id: number) {
  router.push(`/events/${id}`);
}

export default function EventsScreen() {
  const { data, isPending, isError, error, refetch, isRefetching } = useEvents();
  const { savedIds, toggleSaved } = useSavedIds();
  const [search, setSearch] = useState("");

  const filtered = (data ?? []).filter((e) =>
    e.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.info}>
          Swipe or long-press an event to save it. Saved: {savedIds.length}
        </Text>
        <TextInput
          style={styles.search}
          placeholder="Search events"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {isPending && (
        <View style={styles.center}>
          <ActivityIndicator size="large" />
          <Text style={styles.centerText}>Loading events</Text>
        </View>
      )}

      {isError && (
        <View style={styles.center}>
          <Text style={styles.errorTitle}>Could not load events</Text>
          <Text style={styles.errorMsg}>{error.message}</Text>
          <Pressable onPress={() => refetch()} style={styles.retryBtn}>
            <Text style={styles.retryText}>Try again</Text>
          </Pressable>
        </View>
      )}

      {!isPending && !isError && (
        <FlatList
          data={filtered}
          keyExtractor={(e) => String(e.id)}
          renderItem={({ item }) => (
            <EventRow
              event={item}
              // 2. Передаем функции напрямую (без стрелочных функций внутри)
              onOpen={openEvent}
              onToggleSaved={toggleSaved}
              saved={savedIds.includes(item.id)}
            />
          )}
          ListEmptyComponent={<Text style={styles.centerText}>No events match</Text>}
          refreshing={isRefetching}
          onRefresh={() => refetch()}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#ffffff" },
  header: { paddingHorizontal: 16, paddingTop: 100, paddingBottom: 16 },
  info: { marginBottom: 8, color: "#4b5563" },
  search: { padding: 10, borderWidth: 1, borderColor: "#e5e7eb", borderRadius: 8, fontSize: 16 },
  center: { alignItems: "center", marginTop: 24, paddingHorizontal: 16 },
  centerText: { textAlign: "center", marginTop: 12, color: "#4b5563" },
  errorTitle: { fontSize: 18, fontWeight: "bold", color: "#b91c1c" },
  errorMsg: { color: "#b91c1c", marginTop: 4, marginBottom: 12 },
  retryBtn: { paddingVertical: 12, paddingHorizontal: 24, backgroundColor: "#1d4ed8", borderRadius: 8, minHeight: 44, justifyContent: "center" },
  retryText: { color: "#ffffff", fontWeight: "bold" },
});