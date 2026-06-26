
import { useState } from "react";

export default function Register({ goToLogin }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {

    try {

      const res = await fetch(
        "http://localhost:3900/register",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            name,
            email,
            password
          })

        }
      );

      const data = await res.json();

      alert(
        data.message ||
        "Registered Successfully"
      );

      goToLogin();

    }

    catch (err) {

      console.log(err);

      alert("Registration Failed");

    }

  };



  return (

    <div style={styles.page}>


      <div style={styles.card}>


        {/* LEFT */}

        <div style={styles.leftBox}>

          <h1 style={styles.logo}>
            🌿 MindSathi
          </h1>

          <h2>
            Create Your Safe Space
          </h2>

          <p style={styles.leftText}>
            Start your healing journey with AI support.
          </p>

        </div>



        {/* RIGHT */}

        <div style={styles.rightBox}>


          <h2 style={styles.title}>
            Register
          </h2>


          <input

            style={styles.input}

            placeholder="👤 Name"

            value={name}

            onChange={(e)=>
              setName(e.target.value)
            }

          />


          <input

            style={styles.input}

            placeholder="📧 Email"

            value={email}

            onChange={(e)=>
              setEmail(e.target.value)
            }

          />


          <input

            style={styles.input}

            type="password"

            placeholder="🔒 Password"

            value={password}

            onChange={(e)=>
              setPassword(e.target.value)
            }

          />


          <button

            onClick={handleRegister}

            style={styles.button}

          >

            Create Account ✨

          </button>


          <p style={styles.bottomText}>

            Already have an account?{" "}

            <span

              style={styles.link}

              onClick={goToLogin}

            >

              Login

            </span>

          </p>


        </div>


      </div>


    </div>

  );

}



const styles = {

  page: {

    height: "100vh",

    display: "flex",

    justifyContent: "center",

    alignItems: "center",

    background:

      "linear-gradient(135deg,#667eea,#764ba2,#89f7fe)"

  },



  card: {

    width: "850px",

    height: "500px",

    display: "flex",

    borderRadius: "25px",

    overflow: "hidden",

    boxShadow:

      "0 25px 60px rgba(0,0,0,0.25)"

  },



  leftBox: {

    flex: 1,

    background:

      "linear-gradient(135deg,#4facfe,#00f2fe)",

    display: "flex",

    flexDirection: "column",

    justifyContent: "center",

    alignItems: "center",

    color: "white",

    padding: "40px"

  },



  logo: {

    fontSize: "42px",

    marginBottom: "20px"

  },



  leftText: {

    textAlign: "center",

    fontSize: "18px",

    marginTop: "10px",

    opacity: 0.9

  },



  rightBox: {

    flex: 1,

    background: "rgba(255,255,255,0.95)",

    display: "flex",

    flexDirection: "column",

    justifyContent: "center",

    padding: "50px"

  },



  title: {

    fontSize: "32px",

    marginBottom: "25px",

    color: "#333"

  },



  input: {

    padding: "14px",

    marginBottom: "15px",

    borderRadius: "12px",

    border: "1px solid #ddd",

    outline: "none",

    fontSize: "15px"

  },



  button: {

    padding: "14px",

    border: "none",

    borderRadius: "12px",

    cursor: "pointer",

    background:

      "linear-gradient(135deg,#ff9a9e,#fad0c4)",

    color: "#fff",

    fontWeight: "bold",

    fontSize: "16px",

    marginTop: "10px"

  },



  bottomText: {

    marginTop: "20px",

    textAlign: "center",

    color: "#555"

  },



  link: {

    color: "#4facfe",

    cursor: "pointer",

    fontWeight: "bold"

  }

};
