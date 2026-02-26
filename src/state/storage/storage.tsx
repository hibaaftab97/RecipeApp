import AsyncStorage from "@react-native-async-storage/async-storage";

export async function setJson<T>(key: string, value: T): Promise<void> {
    try {
        const jsonValue = JSON.stringify(value);
        await AsyncStorage.setItem(key, jsonValue);
    } catch (e) {
        console.error("Error saving data", e);
    }
}

export async function getJson<T>(key: string): Promise<T | null> {
    try {
        const jsonValue = await AsyncStorage.getItem(key);
        return jsonValue != null ? (JSON.parse(jsonValue) as T) : null;
    } catch (e) {
        console.error("Error reading data", e);
    }
    return null;
}

