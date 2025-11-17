import { useEffect, useState } from "react";
import "./App.css";

interface User {
  id: number;
  ip?: string;
  mac?: string;
  ram?: number;
  ssd?: number;
  nickname?: string;
}

function App() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    async function load() {
      const res = await fetch("http://localhost:3000/servers");
      const data = await res.json();
      setUsers(data);
    }
    load();
  });

  async function RemoveItem(id: number) {
    const res = await fetch(`http://localhost:3000/servers/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(users[id]),
    });
    const data = await res.json();
    setUsers(data);
  }

  return (
    <>
      <div className="container">
        <div className="row">
          {users.map((user) => (
            <div className="card" key={user.id}>
              <div className="card-body">
                <h5 className="card-title">{user.nickname}</h5> 
                <p className="card-text">
                  {user.ip} - {user.mac} - {user.ram} GB - {user.ssd} GB
                </p>
                <button
                  onClick={() => {
                    RemoveItem(user.id);
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
