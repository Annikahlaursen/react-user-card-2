import { useEffect, useState } from "react";
import User from "./components/User";
import Header from "./Header";
import UserList from "./UserList";
import Footer from "./Footer";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function fetchUsers() {
      const response = await fetch(
        "https://raw.githubusercontent.com/cederdorff/race/master/data/users.json"
      );
      const data = await response.json();

      setUsers(data);
    }
    fetchUsers();
  }, []);

  useEffect(() => {
    if (users.length === 0) alert("Ingen brugere!");
  }, [users]);

  return (
    <div className="page">
      <h1>Users</h1>
      <section className="grid">
        {users.map((user) => (
          <User
            key={user.id}
            name={user.name}
            mail={user.mail}
            image={user.image}
          />
        ))}
      </section>
    </div>
  );

  // al kode slutter efter return, så er det JSX som skal vises i nettleseren
}

export default App;
