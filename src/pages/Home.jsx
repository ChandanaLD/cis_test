import React, { useEffect, useState } from "react";
import { getUserAttributes } from "../services/userService";

function Home() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const response = await getUserAttributes();
      setUser(response.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load user information.");
    }
  };

  if (error) return <p style={{ color: "red" }}>{error}</p>;

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <h1>Supplier Portal</h1>

      <h2>Welcome {user.login_name?.[0] ?? user.name ?? "User"}</h2>
      <p>User Type: {user.type?.[0] ?? "N/A"}</p>
      <p>Email: {user.email ?? "N/A"}</p>
      <p>Name: {user.firstname} {user.lastname}</p>

      {user.Groups?.length > 0 && (
        <>
          <h3>Groups</h3>
          <ul>
            {user.Groups.map((group) => (
              <li key={group}>{group}</li>
            ))}
          </ul>
        </>
      )}

      {user.scopes?.length > 0 && (
        <>
          <h3>Scopes</h3>
          <ul>
            {user.scopes.map((scope) => (
              <li key={scope}>{scope}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default Home;