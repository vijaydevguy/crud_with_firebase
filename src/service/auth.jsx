import { auth } from "../service/firebase"

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

export const signIn = async (mail, password) => {
  return await signInWithEmailAndPassword(auth, mail, password);
};

export const createUser = async (mail, password) => {
  return await createUserWithEmailAndPassword(auth, mail, password);
};

export const logout = async () => {
  return await signOut(auth);
};

export const checkUser = (callback) => {
  return onAuthStateChanged(auth, callback);
};
