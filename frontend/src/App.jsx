import React, { useEffect, useState } from "react";

const App = () => {
  const [user, setUser] = useState([]);

  useEffect(() => {
    const getUser = () => {
      fetch("/api/user")
        .then((res) => res.json())
        .then((json) => setUser(json));
    };
    getUser();
  }, []);

  return (
    <div>
      Hello
      {user.map((data) => {
        return (
          <div
            key={data.id}
            style={{ border: "1px solid grey", width: "600px" }}
          >
            <h2>Name: {data.name}</h2>
            <h2>Email: {data.email}</h2>
          </div>
        );
      })}
    </div>
  );
};

export default App;
