import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post(
        "accounts/login/",
        {
          username,
          password,
        }
      );

      localStorage.setItem(
        "access",
        response.data.access
      );

      localStorage.setItem(
        "refresh",
        response.data.refresh
      );

      alert("Login Successful");

      navigate("/");
    }

    catch (error) {

      console.log(error);

      alert(
        JSON.stringify(
          error.response?.data
        )
      );

    }

  };

  return (

    <div className="form-container">

      <h1>Login</h1>

      <form onSubmit={handleLogin}>

        <div className="form-group">

          <label>

            Username

          </label>

          <input

            type="text"

            value={username}

            onChange={(e) =>

              setUsername(
                e.target.value
              )

            }

          />

        </div>


        <div className="form-group">

          <label>

            Password

          </label>

          <input

            type="password"

            value={password}

            onChange={(e) =>

              setPassword(
                e.target.value
              )

            }

          />

        </div>


        <button

          className="submit-btn"

          type="submit"

        >

          Login

        </button>

      </form>

    </div>

  );

}

export default Login;