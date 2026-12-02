const post = async (endpoint, payload) => {
  let response;
  try {
    response = await fetch(`/api/auth/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error('Cannot reach the backend. Start it on port 5001 and verify its MongoDB connection.');
  }

  const responseText = await response.text();
  let result;
  try {
    result = responseText ? JSON.parse(responseText) : null;
  } catch {
    result = null;
  }

  if (!result || typeof result !== 'object') {
    throw new Error(
      `The backend returned an invalid response (HTTP ${response.status}). Verify that it is running and connected to MongoDB.`
    );
  }

  if (!response.ok || !result.success) {
    throw new Error(result.message || 'The authentication request failed.');
  }

  return result;
};

export const registerWithBackend = (userData) => post('register', userData);
export const loginWithBackend = (credentials) => post('login', credentials);
