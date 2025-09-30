

// // // import React, { useEffect, useState, useRef } from "react";
// // // import socket from "./socket";
// // // import "./App.css"; 

// // // const App = () => {
// // //   const [messages, setMessages] = useState([]);
// // //   const [text, setText] = useState("");
// // //   const chatEndRef = useRef(null);

// // //   const names = ["Rehan", "Sahil", "Soual", "Aman", "Nisha", "Riya"];
// // //   const [user] = useState(() => {
// // //     let savedUser = sessionStorage.getItem("chatUser");
// // //     if (!savedUser) {
// // //       savedUser = names[Math.floor(Math.random() * names.length)];
// // //       sessionStorage.setItem("chatUser", savedUser);
// // //     }
// // //     return savedUser;
// // //   });

// // //   useEffect(() => {
// // //     socket.on("receiveMessage", (message) => {
// // //       setMessages((prev) => [...prev, message]);
// // //     });

// // //     return () => socket.off("receiveMessage");
// // //   }, []);

// // //   useEffect(() => {
// // //     chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
// // //   }, [messages]);

// // //   const sendMessage = () => {
// // //     if (text.trim() === "") return;
// // //     socket.emit("sendMessage", { user, text });
// // //     setText("");
// // //   };

// // //   return (
// // //     <div className="container">
// // //       <header>
// // //         <h1>Chat App</h1>
// // //         <p>
// // //           You are: <span className="user-name">{user}</span>
// // //         </p>
// // //       </header>

// // //       <main className="chat-box">
// // //         <div className="messages">
// // //           {messages.map((msg, idx) => {
// // //             const isUser = msg.user === user;
// // //             return (
// // //               <div
// // //                 key={idx}
// // //                 className={`message ${isUser ? "message-right" : "message-left"}`}
// // //               >
// // //                 <div className="message-content">
// // //                   <strong>{msg.user}</strong>
// // //                   <p>{msg.text}</p>
// // //                   <span className="time">
// // //                     {new Date(msg.time).toLocaleTimeString()}
// // //                   </span>
// // //                 </div>
// // //               </div>
// // //             );
// // //           })}
// // //           <div ref={chatEndRef}></div>
// // //         </div>

// // //         <div className="input-box">
// // //           <input
// // //             value={text}
// // //             onChange={(e) => setText(e.target.value)}
// // //             onKeyDown={(e) => e.key === "Enter" && sendMessage()}
// // //             placeholder="Type a message..."
// // //           />
// // //           <button onClick={sendMessage}>Send</button>
// // //         </div>
// // //       </main>
// // //     </div>
// // //   );
// // // };

// // // export default App;





// // // import React, { useEffect, useState, useRef } from "react";
// // // import socket from "./socket";
// // // import "./App.css";

// // // const App = () => {
// // //   const chatEndRef = useRef(null);

// // //   const names = ["Rehan", "Sahil", "Soual", "Aman", "Nisha", "Riya"];

// // //   // Assign unique user per tab
// // //   const [user] = useState(() => {
// // //     let savedUser = sessionStorage.getItem("chatUser");
// // //     if (savedUser) return savedUser;

// // //     let used = JSON.parse(localStorage.getItem("usedNames")) || [];
// // //     let available = names.find((n) => !used.includes(n));

// // //     if (!available) {
// // //       available = "Guest-" + Math.floor(Math.random() * 1000);
// // //     }

// // //     sessionStorage.setItem("chatUser", available);
// // //     localStorage.setItem("usedNames", JSON.stringify([...used, available]));
// // //     return available;
// // //   });

// // //   // Load messages for this user only
// // //   const [messages, setMessages] = useState(() => {
// // //     const saved = localStorage.getItem(`chatMessages_${user}`);
// // //     return saved ? JSON.parse(saved) : [];
// // //   });

// // //   // Free name when tab closes
// // //   useEffect(() => {
// // //     const handleUnload = () => {
// // //       let used = JSON.parse(localStorage.getItem("usedNames")) || [];
// // //       used = used.filter((n) => n !== user);
// // //       localStorage.setItem("usedNames", JSON.stringify(used));
// // //     };
// // //     window.addEventListener("beforeunload", handleUnload);
// // //     return () => window.removeEventListener("beforeunload", handleUnload);
// // //   }, [user]);

// // //   // Listen for incoming messages
// // //   useEffect(() => {
// // //     socket.on("receiveMessage", (message) => {
// // //       if (message.user === user) {
// // //         setMessages((prev) => {
// // //           const updated = [...prev, message];
// // //           localStorage.setItem(`chatMessages_${user}`, JSON.stringify(updated));
// // //           return updated;
// // //         });
// // //       }
// // //     });

// // //     return () => socket.off("receiveMessage");
// // //   }, [user]);

// // //   // Auto scroll
// // //   useEffect(() => {
// // //     chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
// // //   }, [messages]);

// // //   const [text, setText] = useState("");

// // //   const sendMessage = () => {
// // //     if (text.trim() === "") return;
// // //     const msg = {
// // //       user,
// // //       text,
// // //       time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
// // //     };

// // //     // only emit, do NOT add locally (avoid duplicates)
// // //     socket.emit("sendMessage", msg);
// // //     setText("");
// // //   };

// // //   return (
// // //     <div className="container">
// // //       <header>
// // //         <h1>Chat App</h1>
// // //         <p>
// // //           You are: <span className="user-name">{user}</span>
// // //         </p>
// // //       </header>

// // //       <main className="chat-box">
// // //         <div className="messages">
// // //           {messages.map((msg, idx) => {
// // //             const isUser = msg.user === user;
// // //             return (
// // //               <div
// // //                 key={idx}
// // //                 className={`message ${isUser ? "message-right" : "message-left"}`}
// // //               >
// // //                 <div className="message-content">
// // //                   <strong>{msg.user}</strong>
// // //                   <p>{msg.text}</p>
// // //                   <span className="time">{msg.time}</span>
// // //                 </div>
// // //               </div>
// // //             );
// // //           })}
// // //           <div ref={chatEndRef}></div>
// // //         </div>

// // //         <div className="input-box">
// // //           <input
// // //             value={text}
// // //             onChange={(e) => setText(e.target.value)}
// // //             onKeyDown={(e) => e.key === "Enter" && sendMessage()}
// // //             placeholder="Type a message..."
// // //           />
// // //           <button onClick={sendMessage}>Send</button>
// // //         </div>
// // //       </main>
// // //     </div>
// // //   );
// // // };

// // // export default App;



// // // import React, { useEffect, useState, useRef } from "react";
// // // import socket from "./socket";
// // // import "./App.css";

// // // const App = () => {
// // //   const [messages, setMessages] = useState(() => {

// // //     const saved = localStorage.getItem("chatMessages");
// // //     return saved ? JSON.parse(saved) : [];
// // //   });
// // //   const [text, setText] = useState("");
// // //   const chatEndRef = useRef(null);

// // //   // Predefined unique names
// // //   const names = ["Rehan", "Sahil", "Soual", "Aman", "Nisha", "Riya"];

// // //   const [user] = useState(() => {
// // //     let savedUser = sessionStorage.getItem("chatUser");
// // //     if (!savedUser) {
// // //       const usedNames = JSON.parse(localStorage.getItem("usedNames") || "[]");
// // //       const available = names.filter((n) => !usedNames.includes(n));
// // //       savedUser =
// // //         available.length > 0
// // //           ? available[Math.floor(Math.random() * available.length)]
// // //           : "User-" + Math.floor(Math.random() * 1000); 

// // //       sessionStorage.setItem("chatUser", savedUser);
// // //       localStorage.setItem(
// // //         "usedNames",
// // //         JSON.stringify([...usedNames, savedUser])
// // //       );
// // //     }
// // //     return savedUser;
// // //   }); 

// // //   useEffect(() => {
// // //     const handleMessage = (message) => {
// // //       setMessages((prev) => {
// // //         const updated = [...prev, message];
// // //         localStorage.setItem("chatMessages", JSON.stringify(updated));
// // //         return updated;
// // //       });
// // //     };

// // //     socket.on("receiveMessage", handleMessage);

// // //     return () => {
// // //       socket.off("receiveMessage", handleMessage);
// // //     };
// // //   }, []);


// // //   useEffect(() => {
// // //     chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
// // //   }, [messages]);

// // //   // Send a message
// // //   const sendMessage = () => {
// // //     if (text.trim() === "") return;
// // //     const message = { user, text, time: new Date().toISOString() };
// // //     socket.emit("sendMessage", message);
// // //     setText("");
// // //   };

// // //   return (
// // //     <div className="container">
// // //       <header>
// // //         <h1>Chat App</h1>
// // //         <p>
// // //           You are: <span className="user-name">{user}</span>
// // //         </p>
// // //       </header>

// // //       <main className="chat-box">
// // //         <div className="messages">
// // //           {messages.map((msg, idx) => {
// // //             const isUser = msg.user === user;
// // //             return (
// // //               <div
// // //                 key={idx}
// // //                 className={`message ${isUser ? "message-right" : "message-left"}`}
// // //               >
// // //                 <div className="message-content">
// // //                   <strong>{msg.user}</strong>
// // //                   <p>{msg.text}</p>
// // //                   <span className="time">
// // //                     {new Date(msg.time).toLocaleTimeString()}
// // //                   </span>
// // //                 </div>
// // //               </div>
// // //             );
// // //           })}
// // //           <div ref={chatEndRef}></div>
// // //         </div>

// // //         <div className="input-box">
// // //           <input
// // //             value={text}
// // //             onChange={(e) => setText(e.target.value)}
// // //             onKeyDown={(e) => e.key === "Enter" && sendMessage()}
// // //             placeholder="Type a message..."
// // //           />
// // //           <button onClick={sendMessage}>Send</button>
// // //         </div>
// // //       </main>
// // //     </div>
// // //   );
// // // };

// // // export default App;





// import React, { useEffect, useState, useRef } from "react";
// import socket from "./socket";
// import "./App.css";

// const App = () => {
//   const [messages, setMessages] = useState(() => {
//     const saved = localStorage.getItem("chatMessages");
//     return saved ? JSON.parse(saved) : [];
//   });
//   const [text, setText] = useState("");
//   const [users, setUsers] = useState(() => {
//     const saved = localStorage.getItem("chatUsers");
//     return saved ? JSON.parse(saved) : [];
//   });
//   const [selectedUser, setSelectedUser] = useState(null);
//   const chatEndRef = useRef(null);

//   const names = ["Rehan", "Sahil", "Soual", "Aman", "Nisha", "Riya"];

//   // Assign unique user
//   const [user] = useState(() => {
//     let savedUser = sessionStorage.getItem("chatUser");
//     if (!savedUser) {
//       const usedNames = JSON.parse(localStorage.getItem("usedNames") || "[]");
//       const available = names.filter((n) => !usedNames.includes(n));
//       savedUser =
//         available.length > 0
//           ? available[Math.floor(Math.random() * available.length)]
//           : "User-" + Math.floor(Math.random() * 1000);

//       sessionStorage.setItem("chatUser", savedUser);
//       localStorage.setItem(
//         "usedNames",
//         JSON.stringify([...usedNames, savedUser])
//       );
//     }
//     return savedUser;
//   });

//   // Add current user to users list
//   useEffect(() => {
//     const allUsers = JSON.parse(localStorage.getItem("chatUsers") || "[]");
//     if (!allUsers.includes(user)) {
//       const updated = [...allUsers, user];
//       localStorage.setItem("chatUsers", JSON.stringify(updated));
//       setUsers(updated);
//     }
//   }, [user]);

//   // Receive messages
//   useEffect(() => {
//     const handleMessage = (message) => {
//       setMessages((prev) => {
//         const updated = [...prev, message];
//         localStorage.setItem("chatMessages", JSON.stringify(updated));
//         return updated;
//       });

//       // Add sender to user list if new
//       setUsers((prev) => {
//         if (!prev.includes(message.user)) {
//           const updated = [...prev, message.user];
//           localStorage.setItem("chatUsers", JSON.stringify(updated));
//           return updated;
//         }
//         return prev;
//       });
//     };

//     socket.on("receiveMessage", handleMessage);

//     return () => {
//       socket.off("receiveMessage", handleMessage);
//     };
//   }, []);

//   useEffect(() => {
//     chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages, selectedUser]);

//   // Send message
//   const sendMessage = () => {
//     if (text.trim() === "" || !selectedUser) return;
//     const message = {
//       user,
//       to: selectedUser,
//       text,
//       time: new Date().toISOString(),
//     };
//     socket.emit("sendMessage", message);
//     setMessages((prev) => {
//       const updated = [...prev, message];
//       localStorage.setItem("chatMessages", JSON.stringify(updated));
//       return updated;
//     });
//     setText("");
//   };

//   // Filter chat with selected user
//   const filteredMessages = messages.filter(
//     (msg) =>
//       (msg.user === user && msg.to === selectedUser) ||
//       (msg.user === selectedUser && msg.to === user)
//   );

//   return (
//     <div className="app-container">
//       {/* Sidebar User List */}
//       <aside className="user-list">
//         <h3>Users</h3>
//         {users.map((u, idx) => (
//           <div
//             key={idx}
//             className={`user-item ${u === selectedUser ? "active" : ""}`}
//             onClick={() => setSelectedUser(u)}
//           >
//             {u} {u === user && "(You)"}
//           </div>
//         ))}
//       </aside>

//       {/* Chat Section */}
//       <main className="chat-box">
//         <header>
//           <h2>Chat</h2>
//           <p>
//             Logged in as: <span className="user-name">{user}</span>
//           </p>
//           {selectedUser && (
//             <p>
//               Chatting with: <strong>{selectedUser}</strong>
//             </p>
//           )}
//         </header>

//         <div className="messages">
//           {selectedUser ? (
//             filteredMessages.map((msg, idx) => {
//               const isUser = msg.user === user;
//               return (
//                 <div
//                   key={idx}
//                   className={`message ${isUser ? "message-right" : "message-left"}`}
//                 >
//                   <div className="message-content">
//                     <strong>{msg.user}</strong>
//                     <p>{msg.text}</p>
//                     <span className="time">
//                       {new Date(msg.time).toLocaleTimeString()}
//                     </span>
//                   </div>
//                 </div>
//               );
//             })
//           ) : (
//             <p className="no-chat">Select a user to start chatting</p>
//           )}
//           <div ref={chatEndRef}></div>
//         </div>

//         <div className="input-box">
//           <input
//             value={text}
//             onChange={(e) => setText(e.target.value)}
//             onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//             placeholder={
//               selectedUser ? "Type a message..." : "Select a user to chat..."
//             }
//             disabled={!selectedUser}
//           />
//           <button onClick={sendMessage} disabled={!selectedUser}>
//             Send
//           </button>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default App;





import React, { useEffect, useState, useRef } from "react";
// import socket from "./socket";
// import "./App.css";";
import socket from "../socket";
import "../App.css";  

const Chatapp = () => {
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("chatMessages");
    return saved ? JSON.parse(saved) : [];
  });
  const [text, setText] = useState("");
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem("chatUsers");
    return saved ? JSON.parse(saved) : [];
  });
  // const [selectedUser, setSelectedUser] = useState(null);

  const [selectedUser, setSelectedUser] = useState(() => {
  return localStorage.getItem("selectedUser") || null;
});
  const chatEndRef = useRef(null);

  const names = ["Rehan", "Sahil", "Soual", "Aman", "Nisha", "Riya"];
  // time zones 
  // Timezones list
const timezones = [
  { label: "India", value: "Asia/Kolkata" },
  { label: "USA (New York)", value: "America/New_York" },
  { label: "China", value: "Asia/Shanghai" },
  { label: "Russia (Moscow)", value: "Europe/Moscow" },
];

// Store selected timezone (default India)
const [timezone, setTimezone] = useState(() => {
  return localStorage.getItem("chatTimezone") || "Asia/Kolkata";
});


const handleTimezoneChange = (e) => {
  setTimezone(e.target.value);
  localStorage.setItem("chatTimezone", e.target.value);
};

// Format message time
const formatTime = (time) => {
  return new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZone: timezone,
  }).format(new Date(time));
};  








  // const [user] = useState(() => {
  //   let savedUser = sessionStorage.getItem("chatUser");
  //   if (!savedUser) {
  //     const usedNames = JSON.parse(localStorage.getItem("usedNames") || "[]");
  //     const available = names.filter((n) => !usedNames.includes(n));
  //     savedUser =
  //       available.length > 0
  //         ? available[Math.floor(Math.random() * available.length)]
  //         : "User-" + Math.floor(Math.random() * 1000);

  //     sessionStorage.setItem("chatUser", savedUser);
  //     localStorage.setItem(
  //       "usedNames",
  //       JSON.stringify([...usedNames, savedUser])
  //     );
  //   }
  //   return savedUser;
  // });

  const [user] = useState(() => {
  const current = JSON.parse(localStorage.getItem("currentUser"));
  return current ? current.username : "Guest";
});


 

 const handleSelectUser = (u) => {
  setSelectedUser(u);
  localStorage.setItem("selectedUser", u);
};

  
useEffect(() => {
  const allUsers = JSON.parse(localStorage.getItem("chatUsers") || "[]");
  if (!allUsers.includes(user)) {
    const updated = [...allUsers, user];
    localStorage.setItem("chatUsers", JSON.stringify(updated));
    // Filter out the current user from the sidebar
    setUsers(updated.filter(u => u !== user));
  } else {
    setUsers(allUsers.filter(u => u !== user));
  }
}, [user]);





     useEffect(() => {
  const handleMessage = (message) => {

    const allMessages = JSON.parse(localStorage.getItem("chatMessages") || "[]");
    const updated = [...allMessages, message];
    localStorage.setItem("chatMessages", JSON.stringify(updated));


    setMessages(updated);


    setUsers((prev) => {
      if (message.user !== user && !prev.includes(message.user)) {
        const updatedUsers = [...prev, message.user];
        localStorage.setItem("chatUsers", JSON.stringify(updatedUsers));
        return updatedUsers;
      }
      return prev;
    });
  };

  socket.on("receiveMessage", handleMessage);
  // for seen message and unseen mesage status
  socket.on("messageSeen", (updatedMessage) => {
     setMessages((prev) => {
       const updated = prev.map((msg) =>
         msg.time === updatedMessage.time &&
         msg.user === updatedMessage.user
           ? { ...msg, status: "seen" }
           : msg
       );
       localStorage.setItem("chatMessages", JSON.stringify(updated));
       return updated;
     });
   });

  // return () => socket.off("receiveMessage", handleMessage);
     return () => {
     socket.off("receiveMessage", handleMessage);
     socket.off("messageSeen");
   };
}, [user]);


  // useEffect(() => {
  //   chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  // }, [messages, selectedUser]);
  


    useEffect(() => {
   chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
   // mark unseen messages as seen
  if (selectedUser) {
     const unseen = messages.filter(
       (msg) =>
         msg.to === user &&
         msg.user === selectedUser &&
         msg.status !== "seen"
     );
     if (unseen.length > 0) {
       unseen.forEach((msg) => {
         socket.emit("seenMessage", { ...msg, status: "seen" });
     });
     }  }
 }, [messages, selectedUser, user]);

  

  const sendMessage = () => {
  if (text.trim() === "" || !selectedUser) return;
  const message = {
    user,
    to: selectedUser,
    text,
     status: "sent",  // for seen or unseen messages
    time: new Date().toISOString(),
  };

 
  socket.emit("sendMessage", message);

  
  const allMessages = JSON.parse(localStorage.getItem("chatMessages") || "[]");
  const updated = [...allMessages, message];
  localStorage.setItem("chatMessages", JSON.stringify(updated));


  setMessages(updated);

  setText("");
};


  const filteredMessages = messages.filter(
    (msg) =>
      (msg.user === user && msg.to === selectedUser) ||
      (msg.user === selectedUser && msg.to === user)
  );

  return (
    <div className="app-container">
      {/* Left Sidebar */}
      <aside className="sidebar">
        <h3>Users</h3>
        <div className="user-list">
          {users.map((u, idx) => (
            <div
              key={idx}
              className={`user-item ${u === selectedUser ? "active" : ""}`}
               onClick={() => handleSelectUser(u)}

            >
              {u} {u === user && "(You)"}
            </div>
          ))}
        </div>

 
        {/* <div className="user-dropdown">
          <label>
            Switch User:
            <select
              value={user}
              onChange={(e) => {
                sessionStorage.setItem("chatUser", e.target.value);
                window.location.reload();
              }}
            >
              {names.map((n, idx) => (
                <option key={idx} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
        </div> */}



        <div className="user-dropdown">
  <label>
    Switch User:
    <select
      value={user}
      onChange={(e) => {
        const newUser = e.target.value;
        setUser(newUser);
        localStorage.setItem("currentUser", JSON.stringify({ username: newUser }));
        window.location.reload(); 
      }}
    >
      {names.map((n, idx) => (
        <option key={idx} value={n}>
          {n}
        </option>
      ))}
    </select>
  </label>
</div>
 
      </aside>

      {/* Right Chat Section */}
      <main className="chat-section">
        <header>
          <h2>Chat App</h2>
          <p>
            Logged in as: <strong>{user}</strong>
          </p>
          {selectedUser && (
            <p>
              Chatting with: <strong>{selectedUser}</strong>
            </p>
          )}  


          <div className="timezone-select">
    <label>
      Timezone:{" "}
      <select value={timezone} onChange={handleTimezoneChange}>
        {timezones.map((tz, idx) => (
          <option key={idx} value={tz.value}>
            {tz.label}
          </option>
        ))}
      </select>
    </label>
  </div>
        </header>

        <div className="messages">
          {selectedUser ? (
            filteredMessages.map((msg, idx) => {
              const isUser = msg.user === user;
              return (
                <div
                  key={idx}
                  className={`message ${isUser ? "message-right" : "message-left"}`}
                >
                  <div className="message-content">
                    <strong>{msg.user}</strong>
                    <p>{msg.text}</p>
                  
                    
                   

               <span className="time">
  {formatTime(msg.time)}{" "}
  {msg.user === user && (
    <span
      className={`tick ${msg.status === "seen" ? "seen" : "sent"}`}
    >
      {msg.status === "seen" ? "✔✔" : "✔"}
    </span>
  )}
</span>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="no-chat">Select a user to start chatting</p>
          )}
          <div ref={chatEndRef}></div>
        </div>

        <div className="input-box">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder={
              selectedUser ? "Type a message..." : "Select a user to chat..."
            }
            disabled={!selectedUser}
          />
          <button onClick={sendMessage} disabled={!selectedUser}>
            Send
          </button>
        </div>
      </main>
    </div>
  );
};

export default Chatapp;



