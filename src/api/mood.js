export async function getMoodHistory() {

  const token = localStorage.getItem("token");

  const res = await fetch("http://localhost:3900/mood",{

    headers:{
      Authorization:`Bearer ${token}`
    }

  });

  return res.json();
}