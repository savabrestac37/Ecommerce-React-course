import { useState } from "react";
import { AuthContext } from "./auth-context";

export default function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem("users");
    return savedUsers ? JSON.parse(savedUsers) : [];
  });

  function signUp(email, password) {
    const newUser = { email, password };
    const nextUsers = [...users, newUser];
    setUsers(nextUsers);
    localStorage.setItem("users", JSON.stringify(nextUsers));
    return newUser;
  }

  function login(email, password) {
    return users.find(
      (existingUser) =>
        existingUser.email === email && existingUser.password === password,
    );
  }

  return (
    <AuthContext.Provider value={{ signUp, login, users }}>
      {children}
    </AuthContext.Provider>
  );
}
