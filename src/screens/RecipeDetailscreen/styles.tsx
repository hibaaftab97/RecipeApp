import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  content: { padding: 16 },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 12,
  },
  title: { flex: 1, fontSize: 24, fontWeight: "700" },
  favBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#C7C7CC",
  },
  favBtnOn: { borderColor: "#483a18" },
  favText: { fontWeight: "600" },
  favTextOn: { color: "#FF9500" },
  section: { marginTop: 16, fontSize: 18, fontWeight: "700" },
  bullet: { marginTop: 6, fontSize: 16 },
  step: { marginTop: 8, fontSize: 16, lineHeight: 22 },
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: 16 },
  muted: { marginTop: 8, color: "#666" },
  error: { color: "#B00020", textAlign: "center" },
});

export default styles;