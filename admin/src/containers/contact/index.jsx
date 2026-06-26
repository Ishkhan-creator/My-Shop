import { useEffect, useState } from "react";
import axios from "axios";

import {
  Container,
  Sidebar,
  Title,
  List,
  Item,
  MessageBox,
  Button,
  SmallText,
} from "./styled";

export const AdminContact = () => {
  const [messages, setMessages] = useState([]);
  const [selected, setSelected] = useState(null);

  // ================= GET ALL MESSAGES =================
  const getMessages = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:3001/contact/all",

      );

      console.log(res);
      

      setMessages(res.data.messages);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getMessages();
  }, []);

  // ================= MARK AS READ =================
  const markRead = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.patch(
        `http://localhost:3001/contact/${id}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      getMessages();
    } catch (error) {
      console.log(error);
    }
  };

  // ================= DELETE =================
  const deleteMsg = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:3001/contact/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setSelected(null);
      getMessages();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Container>

      {/* LEFT SIDE LIST */}
      <Sidebar>
        <Title>📩 Messages</Title>

        <List>
          {messages.map((msg) => (
            <Item
              key={msg._id}
              onClick={() => setSelected(msg)}
              style={{
                background: msg.isRead ? "#1f2937" : "#111827",
              }}
            >
              <div>{msg.name}</div>
              <SmallText>{msg.email}</SmallText>
            </Item>
          ))}
        </List>
      </Sidebar>

      {/* RIGHT SIDE MESSAGE VIEW */}
      <MessageBox>

        {selected ? (
          <>
            <h2>{selected.name}</h2>
            <p>{selected.email}</p>
            <hr />
            <p>{selected.message}</p>

            <div style={{ marginTop: "20px", display: "flex", gap: "10px" }}>

              {!selected.isRead && (
                <Button
                  onClick={() => markRead(selected._id)}
                  style={{ background: "#3b82f6" }}
                >
                  Mark as read
                </Button>
              )}

              <Button
                onClick={() => deleteMsg(selected._id)}
                style={{ background: "#ef4444" }}
              >
                Delete
              </Button>

            </div>
          </>
        ) : (
          <h3>Select a message</h3>
        )}

      </MessageBox>

    </Container>
  );
};