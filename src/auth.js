import { auth } from "./firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";

// REGISTER
export const register = (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

// LOGIN
export const login = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

// LOGOUT (opsional tapi bagus)
export const logout = () => {
  return signOut(auth);
};
