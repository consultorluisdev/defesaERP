import axios, { type InternalAxiosRequestConfig } from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export { api };

export function ensureApiList<T>(data: unknown, resource: string): T[] {
  if (!Array.isArray(data)) {
    throw new TypeError(`Resposta inválida ao carregar ${resource}.`);
  }

  return data as T[];
}

interface AuthTokens {
  token: string;
  refreshToken: string;
}

type RetryableRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

interface FailedRequest {
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}

let isRefreshing = false;
let failedQueue: FailedRequest[] = [];

const clearStoredAuth = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("user");
  delete api.defaults.headers.common.Authorization;
};

const processQueue = (error: unknown, token?: string) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else if (token) {
      resolve(token);
    } else {
      reject(new Error("Não foi possível renovar a sessão."));
    }
  });
  failedQueue = [];
};

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!axios.isAxiosError(error)) {
      return Promise.reject(error);
    }

    const originalRequest = error.config as RetryableRequestConfig | undefined;
    const isAuthRequest = /\/Auth\/(login|register|refresh)(?:$|\?)/i.test(
      originalRequest?.url ?? "",
    );

    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      originalRequest._retry ||
      isAuthRequest
    ) {
      return Promise.reject(error);
    }

    if (isRefreshing) {
      originalRequest._retry = true;
      return new Promise<string>((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      }).then((token) => {
        originalRequest.headers.Authorization = `Bearer ${token}`;
        return api(originalRequest);
      });
    }

    const refreshToken = localStorage.getItem("refreshToken");
    if (!refreshToken) {
      clearStoredAuth();
      window.location.assign("/login");
      return Promise.reject(error);
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      const response = await api.post<AuthTokens>("/Auth/refresh", {
        refreshToken,
      });
      const { token, refreshToken: newRefreshToken } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("refreshToken", newRefreshToken);
      api.defaults.headers.common.Authorization = `Bearer ${token}`;
      processQueue(null, token);

      originalRequest.headers.Authorization = `Bearer ${token}`;
      return api(originalRequest);
    } catch (refreshError: unknown) {
      processQueue(refreshError);
      clearStoredAuth();
      window.location.assign("/login");
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  },
);

export default api;
