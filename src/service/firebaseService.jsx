import { addDoc, collection } from "firebase/firestore";
import { db } from "./firebase";

const userRef = collection(db, "users");

export const addUser = async (data) => {
  return await addDoc(userRef, data);
};
