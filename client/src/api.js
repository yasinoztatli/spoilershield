// wrapper around fetch: adds the token and throws when the server returns an error
export async function apiRequest(path, method = "GET", body) {
  const headers = { "Content-Type": "application/json" };

  const token = localStorage.getItem("token");
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`/api${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();

  if (!res.ok) {
    const error = new Error(data.error || "Something went wrong");
    // pages check this to tell an expired login (401) apart from other errors
    error.status = res.status;
    throw error;
  }

  return data;
}
