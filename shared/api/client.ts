import axios from "axios";
import Constants from "expo-constants";

const BASE_URL = Constants.expoConfig?.extra?.BASE_URL as string;
console.log(">> BASE_URL =", BASE_URL);

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 5000,
});
