const API_URL = import.meta.env.VITE_API_URL;

async function request(path, options = {}) {
  let response;

  try {
    response = await fetch(`${API_URL}/api${path}`, {
      credentials: 'include',
      ...options,
    });
  } catch {
    throw new Error('Could not reach the server. Check that the backend is running.');
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.message || 'Something went wrong');
    error.status = response.status;
    throw error;
  }

  return data;
}

function sendJson(method, path, body) {
  return request(path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

export const api = {
  getContent: () => request('/content'),
  me: () => request('/auth/me'),
  login: (email, password) =>
    sendJson('POST', '/auth/login', { email, password }),
  logout: () => request('/auth/logout', { method: 'POST' }),
  create: (path, body) => sendJson('POST', path, body),
  save: (path, body) => sendJson('PUT', path, body),
  remove: (path) => request(path, { method: 'DELETE' }),
  uploadImage: (path, file) => {
    const form = new FormData();
    form.append('image', file);
    return request(path, { method: 'PUT', body: form });
  },
};