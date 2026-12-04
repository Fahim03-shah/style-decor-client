import { useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth } from "../firebase/firebase.config";
import AuthContext from "./AuthContext";
import axiosPublic from "../api/axiosPublic";

const googleProvider = new GoogleAuthProvider();

// Saves the user in MongoDB (server ignores duplicates)
const saveUser = async (firebaseUser, extra = {}) => {
  const token = await firebaseUser.getIdToken();
  await axiosPublic.post(
    "/users",
    {
      name: extra.name || firebaseUser.displayName,
      photoURL: extra.photoURL || firebaseUser.photoURL,
    },
    { headers: { Authorization: `Bearer ${token}` } }
  );
};

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const register = async ({ name, email, password, photoURL }) => {
    setLoading(true);
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(result.user, { displayName: name, photoURL });
      await saveUser(result.user, { name, photoURL });
      setUser({ ...result.user, displayName: name, photoURL });
      return result;
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    setLoading(true);
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      await saveUser(result.user).catch(() => {});
      return result;
    } finally {
      setLoading(false);
    }
  };

  const googleLogin = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      await saveUser(result.user);
      return result;
    } finally {
      setLoading(false);
    }
  };

  const updateUserProfile = async (profile) => {
    await updateProfile(auth.currentUser, profile);
    setUser({ ...auth.currentUser, ...profile });
  };

  const logout = () => {
    setLoading(true);
    return signOut(auth);
  };

  // Keeps the user logged in on reload (Firebase persists the session)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const value = { user, loading, setLoading, register, login, googleLogin, logout, updateUserProfile };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
