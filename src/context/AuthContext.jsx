import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

const USERS_KEY = "rsa_users_v1";        // registered users storage
const SESSION_KEY = "rsa_session_v1";    // signed-in user

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  useEffect(() => {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw) setUser(JSON.parse(raw));
    setLoadingAuth(false);
  }, []);

  function _persistUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function _getUsers() {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  }

  function register({ name, email, password }) {
    const users = _getUsers();
    if (users.some(u => u.email === email)) {
      throw new Error("Email already registered");
    }
    const newUser = { id: Date.now(), name, email, password };
    users.push(newUser);
    _persistUsers(users);
    // auto-login
    localStorage.setItem(SESSION_KEY, JSON.stringify({ id: newUser.id, name: newUser.name, email: newUser.email }));
    setUser({ id: newUser.id, name: newUser.name, email: newUser.email });
  }

  function login({ email, password }) {
    const users = _getUsers();
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) throw new Error("Invalid credentials");
    localStorage.setItem(SESSION_KEY, JSON.stringify({ id: found.id, name: found.name, email: found.email }));
    setUser({ id: found.id, name: found.name, email: found.email });
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  }

  // Mock social login: For assignment/demo only — creates/returns a dummy user
  function socialLogin(provider) {
    // provider: "google" or "github"
    const socialNames = { google: "Google User", github: "GitHub User" };
    const email = `${provider}_user@example.com`;
    const users = _getUsers();
    let found = users.find(u => u.email === email);
    if (!found) {
      found = { id: Date.now(), name: socialNames[provider] || "Social User", email, password: null };
      users.push(found);
      _persistUsers(users);
    }
    const session = { id: found.id, name: found.name, email: found.email, provider };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setUser(session);
  }

  const value = {
    user,
    loadingAuth,
    register,
    login,
    logout,
    socialLogin
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
