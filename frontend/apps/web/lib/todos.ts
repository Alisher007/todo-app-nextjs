export async function getTodos(accessToken: string) {
  const res = await fetch("http://localhost:8000/api/todos/todos/", {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${accessToken}`,
                    },
                });

  if (!res.ok) {
    throw new Error("Failed to fetch todos");
  }

  const data = await res.json();
  return data.results; // because your API returns { results: [...] }
}
