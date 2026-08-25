import { StyleSheet, Text, View } from "react-native";

const TRIPS = 14;
const TOTAL_MILES = 128;

export default function StatsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Trip stats</Text>
      <View style={styles.row}>
        <Stat label="Trips" value={String(TRIPS)} />
        <Stat label="Miles" value={String(TOTAL_MILES)} />
      </View>
    </View>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 16 },
  title: { fontSize: 24, fontWeight: "600" },
  row: { flexDirection: "row", gap: 16 },
  stat: { flex: 1, padding: 16, borderRadius: 12, backgroundColor: "#f0f0f0" },
  statValue: { fontSize: 28, fontWeight: "700" },
  statLabel: { fontSize: 14, color: "#666" },
});
