import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

// ======================================================
// BASE URL
// ======================================================

// Ganti IP jika IP laptop berubah
export const BASE_URL = "http://10.149.133.58:8000/api";

// ======================================================
// AXIOS INSTANCE
// ======================================================

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

// ======================================================
// REQUEST INTERCEPTOR
// ======================================================

api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem("token");

    console.log("====================================");
    console.log("REQUEST");
    console.log("URL :", config.baseURL + config.url);
    console.log("METHOD :", config.method?.toUpperCase());
    console.log("DATA :", config.data);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log("TOKEN :", token);
    }

    console.log("====================================");

    return config;
  },
  (error) => {
    console.log("REQUEST ERROR");
    console.log(error);

    return Promise.reject(error);
  }
);

// ======================================================
// RESPONSE INTERCEPTOR
// ======================================================

api.interceptors.response.use(
  (response) => {
    console.log("====================================");
    console.log("RESPONSE SUCCESS");
    console.log("STATUS :", response.status);
    console.log("DATA :", response.data);
    console.log("====================================");

    return response;
  },
  (error) => {
    console.log("====================================");
    console.log("RESPONSE ERROR");

    console.log("MESSAGE :", error.message);

    if (error.response) {
      console.log("STATUS :", error.response.status);
      console.log("DATA :", error.response.data);
    } else if (error.request) {
      console.log("REQUEST :", error.request);
    } else {
      console.log("ERROR :", error);
    }

    console.log("====================================");

    return Promise.reject(error);
  }
);

// ======================================================
// AUTH
// ======================================================

export const register = async (data) => {
  try {
    const response = await api.post("/register", data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const login = async (data) => {
  try {
    console.log("========== LOGIN ==========");
    console.log("BASE URL :", BASE_URL);
    console.log("EMAIL :", data.email);
    console.log("PASSWORD :", data.password);

    const response = await api.post("/login", data);

    console.log("LOGIN BERHASIL");
    console.log(response.data);

    return response.data;
  } catch (error) {
    console.log("========== LOGIN GAGAL ==========");

    console.log("MESSAGE :", error.message);

    if (error.response) {
      console.log("STATUS :", error.response.status);
      console.log("DATA :", error.response.data);
    } else if (error.request) {
      console.log("REQUEST :", error.request);
    } else {
      console.log("ERROR :", error);
    }

    throw error;
  }
};

export const logout = async () => {
  try {
    const response = await api.post("/logout");
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getProfile = async () => {
  try {
    const response = await api.get("/profile");
    return response.data;
  } catch (error) {
    throw error;
  }
};

// ======================================================
// PRODUCTS
// ======================================================

export const getProducts = async () => {
  try {
    const response = await api.get("/products");
    return response.data;
  } catch (error) {
    throw error;
  }
};

// ======================================================
// CATEGORIES
// ======================================================

export const getCategories = async () => {
  try {
    const response = await api.get("/categories");
    return response.data;
  } catch (error) {
    throw error;
  }
};