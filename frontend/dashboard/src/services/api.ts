export const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

const getAuthHeader = () => {
  if (typeof window === 'undefined') return {} as Record<string, string>;
  const token = localStorage.getItem('token');
  return token ? { 'Authorization': `Bearer ${token}` } : {} as Record<string, string>;
};

async function handleResponse(res: Response, name: string) {
  if (!res.ok) {
    const detail = await res.json().catch(() => ({ detail: "Unknown error" }));
    throw new Error(`[${name}] ${detail.detail || res.statusText}`);
  }
  return res.json();
}

// Auth Services
export async function loginUser(formData: FormData) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    body: formData,
  });
  const data = await handleResponse(res, "Login");
  if (data.access_token) {
    localStorage.setItem('token', data.access_token);
  }
  return data;
}

export async function registerUser(userData: any) {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  return handleResponse(res, "Registration");
}

export async function fetchCurrentUser() {
  const res = await fetch(`${BASE_URL}/auth/me`, {
    headers: { ...getAuthHeader() },
  });
  return handleResponse(res, "User Profile");
}

// Stock Services
export async function fetchStockHistory(ticker: string) {
  const res = await fetch(`${BASE_URL}/stocks/history/${ticker}`, {
    headers: { ...getAuthHeader() },
  });
  return handleResponse(res, "History");
}

export async function fetchStockForecast(ticker: string) {
  const res = await fetch(`${BASE_URL}/stocks/forecast/${ticker}`, {
    headers: { ...getAuthHeader() },
  });
  return handleResponse(res, "Forecast");
}

export async function fetchStockAnomalies(ticker: string) {
  const res = await fetch(`${BASE_URL}/stocks/anomalies/${ticker}`, {
    headers: { ...getAuthHeader() },
  });
  return handleResponse(res, "Anomalies");
}

export async function fetchStockQuote(ticker: string) {
  const res = await fetch(`${BASE_URL}/stocks/quote/${ticker}`, {
    headers: { ...getAuthHeader() },
  });
  return handleResponse(res, "Quote");
}

export async function fetchMarketAnalysis(ticker: string) {
  const res = await fetch(`${BASE_URL}/stocks/analysis/${ticker}`, {
    headers: { ...getAuthHeader() },
  });
  return handleResponse(res, "Market Analysis");
}

export async function fetchAuditLogs() {
  const res = await fetch(`${BASE_URL}/stocks/audit/logs`, {
    headers: { ...getAuthHeader() },
  });
  return handleResponse(res, "Audit Logs");
}

// Watchlist Services
export async function addToWatchlist(ticker: string) {
  const res = await fetch(`${BASE_URL}/stocks/watchlist/${ticker}`, {
    method: 'POST',
    headers: { ...getAuthHeader() },
  });
  return handleResponse(res, "Watchlist Add");
}

export async function removeFromWatchlist(ticker: string) {
  const res = await fetch(`${BASE_URL}/stocks/watchlist/${ticker}`, {
    method: 'DELETE',
    headers: { ...getAuthHeader() },
  });
  return handleResponse(res, "Watchlist Remove");
}
