import React, { useEffect, useState } from "react";
import axios from "axios";

const API_LINK =
  process.env.REACT_APP_API_URL || "https://experiment15-backend.onrender.com/";

function App() {
  const [backendMessage, setBackendMessage] = useState("");
  const [userName, setUserName] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [responseMessage, setResponseMessage] = useState("");
  const [warningMessage, setWarningMessage] = useState("");
  const [buttonLoading, setButtonLoading] = useState(false);

  useEffect(() => {
    axios
      .get(`${API_LINK}/message`)
      .then((responseData) => {
        setBackendMessage(responseData.data.message);
      })
      .catch(() => {
        setBackendMessage("Backend connection failed.");
      });
  }, []);

  const submitUserData = async (e) => {
    e.preventDefault();

    setButtonLoading(true);
    setWarningMessage("");
    setResponseMessage("");

    try {
      const output = await axios.post(
        `${API_LINK}/submit`,
        {
          fullName: userName,
          userEmail: emailAddress
        }
      );

      setResponseMessage(output.data.confirmation);

      setUserName("");
      setEmailAddress("");
    } catch (errorData) {
      setWarningMessage(
        errorData.response?.data?.error ||
          "Something went wrong."
      );
    } finally {
      setButtonLoading(false);
    }
  };

  return (
    <div>
      <h1>React Full Stack Application</h1>

      <h2>Backend Response:</h2>

      <p>{backendMessage || "Loading..."}</p>

      <h2>User Information Form</h2>

      <form onSubmit={submitUserData}>
        <input
          type="text"
          placeholder="Enter Name"
          value={userName}
          onChange={(e) =>
            setUserName(e.target.value)
          }
          required
        />

        <br />
        <br />

        <input
          type="email"
          placeholder="Enter Email"
          value={emailAddress}
          onChange={(e) =>
            setEmailAddress(e.target.value)
          }
          required
        />

        <br />
        <br />

        <button
          type="submit"
          disabled={buttonLoading}
        >
          {buttonLoading
            ? "Submitting..."
            : "Send Data"}
        </button>
      </form>

      {responseMessage && (
        <p>✅ {responseMessage}</p>
      )}

      {warningMessage && (
        <p>❌ {warningMessage}</p>
      )}
    </div>
  );
}

export default App;