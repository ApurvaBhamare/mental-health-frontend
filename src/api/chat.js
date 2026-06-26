

export const sendMessage = async (message) => {

  const token = localStorage.getItem("token");

  const res = await fetch(
    "http://localhost:3900/chat",
    {

      method: "POST",

      headers: {

        "Content-Type": "application/json",

        "Authorization":
        `Bearer ${token}`

      },

      body: JSON.stringify({

        message

      })

    }

  );

  const data = await res.json();

  return data;

};





export const getChats = async () => {

  const token = localStorage.getItem("token");

  const res = await fetch(
    "http://localhost:3900/chats",
    {

      method: "GET",

      headers: {

        "Authorization":
        `Bearer ${token}`

      }

    }

  );

  const data = await res.json();

  return data;

};

