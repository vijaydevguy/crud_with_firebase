import { useEffect, useState } from "react";
import { signIn, createUser } from "../service/auth";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../service/firebase";
import { useNavigate } from "react-router-dom";

export const useAuth = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [signedUser, setSignedUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setSignedUser(user);
      } else {
        setSignedUser(null);
      }
    });

    return () => unsubscribe();
  }, []);

  const signin = async (mail, password) => {
    setLoading(true);
    try {
      const res = await signIn(mail, password);
      return { success: true, user: res.user };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const signup = async (mail, password) => {
    setLoading(true);
    try {
      const res = await createUser(mail, password);
      return { success: true, user: res.user };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  return { signin, signup, signedUser, loading };
};
