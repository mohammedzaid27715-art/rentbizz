import { useState } from "react";

import { useNavigate }

from "react-router-dom";

import API

from "../services/api";


function Register() {

  const navigate = useNavigate();

  const [username,

    setUsername]

    = useState("");

  const [email,

    setEmail]

    = useState("");

  const [password,

    setPassword]

    = useState("");

  const [phone,

    setPhone]

    = useState("");

  const [role,

    setRole]

    = useState("RENTER");


  const handleRegister

    = async (e) => {

    e.preventDefault();

    try {

      await API.post(

        "accounts/register/",

        {

          username,

          email,

          password,

          role,

          phone_number: phone,

        }

      );


      alert(

        "Registration Successful"

      );


      navigate("/login");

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

      <h1>

        Register

      </h1>


      <form

        onSubmit={handleRegister}

      >

        <div className="form-group">

          <label>

            Username

          </label>

          <input

            type="text"

            value={username}

            onChange={(e)=>

              setUsername(

                e.target.value

              )

            }

          />

        </div>


        <div className="form-group">

          <label>

            Email

          </label>

          <input

            type="email"

            value={email}

            onChange={(e)=>

              setEmail(

                e.target.value

              )

            }

          />

        </div>


        <div className="form-group">

          <label>

            Phone Number

          </label>

          <input

            type="text"

            value={phone}

            onChange={(e)=>

              setPhone(

                e.target.value

              )

            }

          />

        </div>


        <div className="form-group">

          <label>

            Role

          </label>

          <select

            value={role}

            onChange={(e)=>

              setRole(

                e.target.value

              )

            }

          >

            <option

              value="RENTER"

            >

              Renter

            </option>


            <option

              value="OWNER"

            >

              Owner

            </option>

          </select>

        </div>


        <div className="form-group">

          <label>

            Password

          </label>

          <input

            type="password"

            value={password}

            onChange={(e)=>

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

          Register

        </button>

      </form>

    </div>

  );

}

export default Register;