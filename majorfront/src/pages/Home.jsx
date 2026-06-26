import { useState, useEffect } from "react";
import { API } from "../api";

export default function Home() {
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [data, setData] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const res = await API.get("/requests");
      setData(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const sendRequest = async () => {
    try {
      const res = await API.post("/requests/create", {
        username,
        message,
      });

      setData([...data, res.data]);

      setUsername("");
      setMessage("");

      alert("Request Sent Successfully!");
    } catch (error) {
      console.log(error);
    }
  };

  const acceptRequest = async (id) => {
    try {
      const res = await API.put(`/requests/accept/${id}`);

      setData(
        data.map((item) =>
          item._id === id ? res.data : item
        )
      );
    } catch (error) {
      console.log(error);
    }
  };

  const rejectRequest = async (id) => {
    try {
      const res = await API.put(`/requests/reject/${id}`);

      setData(
        data.map((item) =>
          item._id === id ? res.data : item
        )
      );
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Stranger Collaboration Platform</h1>

      <input
        type="text"
        placeholder="Enter Name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="Enter Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <br />
      <br />

      <button onClick={sendRequest}>
        Send Collaboration Request
      </button>

      <hr />

      <h2>All Requests</h2>

      {data.map((item) => (
        <div
          key={item._id}
          style={{
            border: "1px solid black",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h3>{item.username}</h3>

          <p>{item.message}</p>

          <p>
            <strong>Status:</strong> {item.status}
          </p>

          {item.status === "pending" && (
            <>
              <button
                onClick={() =>
                  acceptRequest(item._id)
                }
              >
                Accept
              </button>

              <button
                onClick={() =>
                  rejectRequest(item._id)
                }
                style={{ marginLeft: "10px" }}
              >
                Reject
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}