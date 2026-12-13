import { createContext, useContext, useEffect, useState } from "react";
import {
  onAuthStateChanged, signOut, createUserWithEmailAndPassword, signInWithEmailAndPassword,
  sendEmailVerification, GoogleAuthProvider, signInWithPopup,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import { isCampusEmail } from "@/lib/domain";

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);

const fail = (message) => Object.assign(new Error(message), { friendly: true });

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) { setLoading(false); return; }
    // Firebase keeps the session itself, so a refresh does not sign the user out.
    return onAuthStateChanged(auth, (u) => { setUser(u); setLoading(false); });
  }, []);

  // A user may enter the private area only if signed in + verified + campus email.
  const canEnter = !!user && user.emailVerified && isCampusEmail(user.email);

  async function register(email, password) {
    if (!isCampusEmail(email)) throw fail("Use your campus email that ends with @ac.bd (for example student@iiuc.ac.bd).");
    const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
    await sendEmailVerification(cred.user);
    await signOut(auth); // must verify first, then sign in
  }

  async function login(email, password) {
    if (!isCampusEmail(email)) throw fail("Only @ac.bd campus emails can sign in.");
    const { user: u } = await signInWithEmailAndPassword(auth, email.trim(), password);
    if (!u.emailVerified) {
      await sendEmailVerification(u).catch(() => {});
      await signOut(auth);
      throw fail("Your email is not verified yet. We sent a new verification link. Open it, then sign in again.");
    }
  }

  async function loginWithGoogle() {
    const { user: u } = await signInWithPopup(auth, new GoogleAuthProvider());
    if (!isCampusEmail(u.email) || !u.emailVerified) {
      await signOut(auth);
      throw fail("Google account must be a verified @ac.bd campus email.");
    }
  }

  const logout = () => signOut(auth);

  return (
    <Ctx.Provider value={{ user, loading, canEnter, register, login, loginWithGoogle, logout }}>
      {children}
    </Ctx.Provider>
  );
}
