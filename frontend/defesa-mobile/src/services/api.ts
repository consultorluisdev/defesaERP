import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

const DEFAULT_API_URL = 'http://localhost:5105/api';
const TOKEN_KEY = 'defesa-mobile-token';
const REQUEST_TIMEOUT = 15_000;

export const API_URL = (
  process.env.EXPO_PUBLIC_API_URL?.trim() || DEFAULT_API_URL
).replace(/\/+$/, '');

export class ApiError extends Error {
  public readonly status: number;
  public readonly details?: unknown;

  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}

// ========================
// TOKEN SEGURO
// ========================

// Fallback em memória apenas para a versão web (SecureStore é nativo).
let webToken: string | null = null;

export async function setToken(token: string): Promise<void> {
  if (Platform.OS === 'web') {
    webToken = token;
    return;
  }
  await SecureStore.setItemAsync(TOKEN_KEY, token);
}

export async function getToken(): Promise<string | null> {
  if (Platform.OS === 'web') {
    return webToken;
  }
  return SecureStore.getItemAsync(TOKEN_KEY);
}

export async function clearToken(): Promise<void> {
  if (Platform.OS === 'web') {
    webToken = null;
    return;
  }
  await SecureStore.deleteItemAsync(TOKEN_KEY);
}

// =====================================
// TRATAMENTO DE RESPOSTAS
// =====================================

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function getErrorMessage(body: unknown, fallback: string): string {
  if (!isRecord(body)) {
    return fallback;
  }

  for (const key of ['message', 'title', 'error']) {
    const value = body[key];
    if (typeof value === 'string' && value.trim()) {
      return value;
    }
  }

  return fallback;
}

// =====================================
// CLIENTE HTTP
// =====================================

interface ApiRequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: unknown;
  headers?: Record<string, string>;
  timeout?: number;
}

async function apiFetch<T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const {
    method = 'GET',
    body,
    headers = {},
    timeout = REQUEST_TIMEOUT,
  } = options;

  const url = `${API_URL}/${path.replace(/^\/+/, '')}`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  const requestHeaders: Record<string, string> = {
    Accept: 'application/json',
    ...headers,
  };

  if (body !== undefined) {
    requestHeaders['Content-Type'] = 'application/json';
  }

  try {
    const token = await getToken();
    if (token) {
      requestHeaders.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(url, {
      method,
      headers: requestHeaders,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    if (response.status === 204) {
      return undefined as T;
    }

    const responseText = await response.text();
    let responseBody: unknown = undefined;

    if (responseText.trim()) {
      try {
        responseBody = JSON.parse(responseText) as unknown;
      } catch {
        responseBody = responseText;
      }
    }

    if (!response.ok) {
      const fallback =
        response.statusText || `Erro HTTP ${response.status}`;

      throw new ApiError(
        getErrorMessage(responseBody, fallback),
        response.status,
        responseBody,
      );
    }

    return responseBody as T;
  } catch (error: unknown) {
    if (error instanceof ApiError) {
      throw error;
    }

    if (error instanceof Error && error.name === 'AbortError') {
      throw new ApiError(
        'A solicitação demorou muito. Tente novamente.',
        0,
      );
    }

    throw new ApiError(
      'Não foi possível conectar ao servidor. Verifique sua conexão.',
      0,
      error,
    );
  } finally {
    clearTimeout(timeoutId);
  }
}

// =====================================
// API PÚBLICA
// =====================================

export const api = {
  get<T>(path: string): Promise<T> {
    return apiFetch<T>(path, { method: 'GET' });
  },

  post<T>(path: string, body?: unknown): Promise<T> {
    return apiFetch<T>(path, { method: 'POST', body });
  },

  put<T>(path: string, body?: unknown): Promise<T> {
    return apiFetch<T>(path, { method: 'PUT', body });
  },

  delete<T>(path: string, body?: unknown): Promise<T> {
    return apiFetch<T>(path, { method: 'DELETE', body });
  },
};
