import { useState } from "react";
import { AuthContext } from "./auth-context";

export default function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem("users");
    return savedUsers ? JSON.parse(savedUsers) : [];
  });
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem("currentUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  function signUp(email, password) {
    const exists = users.some((user) => user.email === email);
    if (exists) {
      return { ok: false, message: "Email already exists" };
    }

    const newUser = { email, password };
    const nextUsers = [...users, newUser];

    setUsers(nextUsers);
    setCurrentUser(newUser);
    localStorage.setItem("users", JSON.stringify(nextUsers));
    localStorage.setItem("currentUser", JSON.stringify(newUser));

    return { ok: true, user: newUser };
  }

  function login(email, password) {
    const user = users.find(
      (existingUser) =>
        existingUser.email === email && existingUser.password === password,
    );

    if (!user) {
      return null;
    }

    setCurrentUser(user);
    localStorage.setItem("currentUser", JSON.stringify(user));
    return user;
  }

  function logout() {
    setCurrentUser(null);
    localStorage.removeItem("currentUser");
  }

  return (
    <AuthContext.Provider value={{ signUp, login, logout, currentUser }}>
      {children}
    </AuthContext.Provider>
  );
}
