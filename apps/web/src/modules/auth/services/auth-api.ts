export interface LoginPayload {
  email: string;
  password: string;
}

export interface UserSession {
  id: string;
  name: string;
  email: string;
}

export interface AuthResponse {
  status: 'success' | 'error';
  data: {
    user: UserSession;
    accessToken: string;
  };
  message?: string;
}

export async function login(payload: LoginPayload): Promise<AuthResponse> {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Falha ao autenticar');
  }

  return data as AuthResponse;
}
