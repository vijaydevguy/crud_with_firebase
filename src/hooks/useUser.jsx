import { useState } from "react";
import { addUser } from "../service/firebaseService";

export const useUser = () => {
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const [ref, setRef] = useState(null);

  const add = async (data) => {
    setLoading(true);
    setErr("");
    try {
      const ref = await addUser(data);
      setRef(ref);
    } catch (error) {
      setErr("Creating user failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return { add, loading, err, ref };
};
