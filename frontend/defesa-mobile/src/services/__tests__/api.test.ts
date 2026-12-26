import * as SecureStore from 'expo-secure-store';

jest.mock('expo-secure-store', () => ({
  setItemAsync: jest.fn(),
  getItemAsync: jest.fn(),
  deleteItemAsync: jest.fn(),
}));

import {
  api,
  ApiError,
  API_URL,
  setToken,
  getToken,
  clearToken,
} from '../api';

const mockSecureStore = SecureStore as jest.Mocked<typeof SecureStore>;

function mockResponse(status: number, body: string, statusText = 'OK') {
  return {
    status,
    ok: status >= 200 && status < 300,
    statusText,
    text: async () => body,
  } as unknown as Response;
}

describe('api client (smoke)', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    jest.clearAllMocks();
    mockSecureStore.getItemAsync.mockResolvedValue(null);
    mockSecureStore.setItemAsync.mockResolvedValue(undefined);
    mockSecureStore.deleteItemAsync.mockResolvedValue(undefined);
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('normaliza API_URL padrao sem barra final', () => {
    expect(API_URL).toBe('http://localhost:5105/api');
  });

  it('salva, le e limpa o token no SecureStore', async () => {
    await setToken('abc');
    expect(mockSecureStore.setItemAsync).toHaveBeenCalledWith(
      'defesa-mobile-token',
      'abc',
    );

    mockSecureStore.getItemAsync.mockResolvedValueOnce('abc');
    await expect(getToken()).resolves.toBe('abc');

    await clearToken();
    expect(mockSecureStore.deleteItemAsync).toHaveBeenCalledWith(
      'defesa-mobile-token',
    );
  });

  it('faz GET sem token e normaliza path', async () => {
    const fetchMock = jest
      .fn()
      .mockResolvedValue(mockResponse(200, JSON.stringify({ ok: true })));
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const result = await api.get<{ ok: boolean }>('/health');

    expect(result).toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledWith(
      'http://localhost:5105/api/health',
      expect.objectContaining({
        method: 'GET',
        headers: { Accept: 'application/json' },
        body: undefined,
      }),
    );
  });

  it('envia Bearer quando existe token', async () => {
    mockSecureStore.getItemAsync.mockResolvedValueOnce('token-123');
    const fetchMock = jest.fn().mockResolvedValue(mockResponse(204, ''));
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    await expect(api.get('/me')).resolves.toBeUndefined();

    expect(fetchMock).toHaveBeenCalledWith(
      'http://localhost:5105/api/me',
      expect.objectContaining({
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer token-123',
        },
      }),
    );
  });

  it('envia JSON no POST', async () => {
    const fetchMock = jest
      .fn()
      .mockResolvedValue(mockResponse(200, JSON.stringify({ id: 1 })));
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const result = await api.post('/login', { user: 'x', pass: 'y' });

    expect(result).toEqual({ id: 1 });
    const call = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(call[1].method).toBe('POST');
    expect(call[1].headers).toEqual({
      Accept: 'application/json',
      'Content-Type': 'application/json',
    });
    expect(call[1].body).toBe(JSON.stringify({ user: 'x', pass: 'y' }));
  });

  it('lanca ApiError com status e mensagem do backend', async () => {
    const fetchMock = jest
      .fn()
      .mockResolvedValue(
        mockResponse(401, JSON.stringify({ message: 'Credenciais inválidas' }), 'Unauthorized'),
      );
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    await expect(api.post('/auth/login', {})).rejects.toMatchObject({
      name: 'ApiError',
      status: 401,
      message: 'Credenciais inválidas',
    });

    try {
      await api.get('/erro');
      throw new Error('deveria ter lancado');
    } catch (error) {
      expect(error).toBeInstanceOf(ApiError);
      expect((error as ApiError).status).toBe(401);
    }
  });

  it('converte falha de rede em ApiError status 0', async () => {
    const fetchMock = jest.fn().mockRejectedValue(new TypeError('Network request failed'));
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    await expect(api.get('/health')).rejects.toMatchObject({
      name: 'ApiError',
      status: 0,
    });
  });

  it('converte timeout em ApiError status 0', async () => {
    const fetchMock = jest.fn().mockRejectedValue(
      Object.assign(new Error('Aborted'), { name: 'AbortError' }),
    );
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    await expect(api.get('/health')).rejects.toMatchObject({
      name: 'ApiError',
      status: 0,
      message: 'A solicitação demorou muito. Tente novamente.',
    });
  });
});
