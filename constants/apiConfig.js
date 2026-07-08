import Constants from "expo-constants";

let localIp = "localhost"; // Fallback default

// Constants.expoConfig?.hostUri biasanya mengembalikan IP komputer host (misal: 192.168.1.17:8081) saat jalan di mode development
if (Constants.expoConfig?.hostUri) {
  localIp = Constants.expoConfig.hostUri.split(':')[0];
}

export const API_BASE_URL = `http://${localIp}:8080/api`;
