export const loginUser = async (email, password) => {

  console.log("🔥 API FUNCTION STARTED");

  const res = await fetch("http://localhost:3900/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  console.log("🔥 API RESPONSE:", data);

  return data;
};