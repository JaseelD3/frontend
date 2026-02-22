// /**
//  * Axios instance with auth token interceptor.
//  * Sends Firebase ID token as Bearer for backend validation.
//  */

// import axios, { type AxiosInstance } from "axios"
// // import { getAuthToken } from "@/lib/auth"

// const API_BASE_URL = import.meta.env.VITE_API_URL ?? ""

// const apiClient: AxiosInstance = axios.create({
//   baseURL: API_BASE_URL,
//   withCredentials: true,
//   headers: { "Content-Type": "application/json" },
// })

// // apiClient.interceptors.request.use(
// //   async (config) => {
// //     const token = await getAuthToken()
// //     if (token && config.headers) {
// //       config.headers.Authorization = `Bearer ${token}`
// //     }
// //     return config
// //   },
// //   (error) => Promise.reject(error)
// // )

// apiClient.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     if (error.response?.status === 401) {
//       window.dispatchEvent(new CustomEvent("auth:logout"))
//     }
//     return Promise.reject(error)
//   }
// )

// export default apiClient


/* eslint-disable @typescript-eslint/no-explicit-any */
import axios, { type AxiosError, type AxiosInstance } from "axios";
import { useAuthStore } from "@/store/auth-store";
import { sessionService } from "./sessions";
const API_BASE_URL = import.meta.env.VITE_API_URL;

const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

// Add request queue management
let refreshPromise: Promise<any> | null = null;

apiClient.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        const originalRequest = error.config;
        const authStore = useAuthStore.getState();

        if (
            error.response?.status === 401 &&
            (error.response?.data as any)?.message === "Expired token" &&
            originalRequest &&
            !(originalRequest as any)._retry
        ) {
            (originalRequest as any)._retry = true;

            // Use single refresh promise to prevent multiple refresh calls
            if (!refreshPromise) {
                refreshPromise = sessionService.refreshToken()
                    .finally(() => {
                        refreshPromise = null;
                    });
            }

            try {
                await refreshPromise;
                return apiClient.request(originalRequest);
            } catch (refreshError) {
                authStore.reset();
                // Use router navigation instead of window.location
                window.dispatchEvent(new CustomEvent('auth:logout'));
                return Promise.reject(refreshError);
            }
        }

        if (
            error.response?.status === 401 &&
            (error.response?.data as any)?.message === "Invalid token"
        ) {
            authStore.reset();
            window.dispatchEvent(new CustomEvent('auth:logout'));
            return Promise.reject(error);
        }

        return Promise.reject(error);
    }
);

export default apiClient;
