import { Platform } from "react-native";

// Android emulator -> host localhost is 10.0.2.2
// iOS simulator -> localhost works
const baseUrl: string = Platform.select({
  ios: "http://localhost:3000",
  android: "http://10.0.2.2:3001",
  default: "http://localhost:3001",
}) as string;

export async function httpGet<T>(path: string): Promise<T> {
  const res = await fetch(`${baseUrl}${path}`);
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }
  return (await res.json()) as T;
}