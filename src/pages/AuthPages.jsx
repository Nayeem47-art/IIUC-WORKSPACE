import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useAuth } from "@/context/AuthContext";
import { configMissing } from "@/lib/firebase";

const explain = (e) => {
  if (e.friendly) return e.message;
  const m = {
    "auth/email-already-in-use": "This email is already registered. Try signing in.",
    "auth/weak-password": "Password is too weak. Use at least 6 characters.",
    "auth/invalid-credential": "Email or password is wrong.",
    "auth/invalid-email": "This email address is not valid.",
    "auth/too-many-requests": "Too many tries. Wait a few minutes and try again.",
    "auth/network-request-failed": "Network problem. Check your internet connection.",
    "auth/popup-closed-by-user": "Google sign-in was closed before it finished.",
  };
  return m[e.code] || "Something went wrong. Please try again.";
};

function AuthForm({ mode }) {
  const isLogin = mode === "login";
  const { login, register, loginWithGoogle, canEnter, loading } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState(loc.state?.msg ? { kind: "default", text: loc.state.msg } : null);

  if (!loading && canEnter) return <Navigate to="/dashboard" replace />;

  async function run(fn, done) {
    setBusy(true); setRes(null);
    try { await fn(); done?.(); } catch (e) { setRes({ kind: "destructive", text: explain(e) }); }
    setBusy(false);
  }
  const submit = (e) => {
    e.preventDefault();
    if (!email || !password) return setRes({ kind: "destructive", text: "Please fill in email and password." });
    run(isLogin ? () => login(email, password) : () => register(email, password),
      isLogin ? () => nav(loc.state?.from || "/dashboard", { replace: true })
              : () => setRes({ kind: "success", text: "Account created. We sent a verification link to your email. Open it, then come back and sign in." }));
  };

  return (
    <div className="mx-auto grid max-w-md gap-4 px-4 py-14">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl uppercase">{isLogin ? "Sign in" : "Create account"}</CardTitle>
          <CardDescription>Use your campus email, like student@iiuc.ac.bd</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={submit} className="grid gap-3" noValidate>
            {configMissing && (
              <Alert variant="destructive"><AlertTitle>Firebase is not set up</AlertTitle>
                <AlertDescription>Add your keys to a <code>.env</code> file (see <code>.env.example</code>) and restart.</AlertDescription></Alert>
            )}
            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-semibold">Campus email</label>
              <Input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@iiuc.ac.bd" />
            </div>
            <div>
              <label htmlFor="pw" className="mb-1 block text-sm font-semibold">Password</label>
              <Input id="pw" type="password" autoComplete={isLogin ? "current-password" : "new-password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" />
            </div>
            {res && <Alert variant={res.kind}><AlertDescription>{res.text}</AlertDescription></Alert>}
            <Button type="submit" disabled={busy || configMissing}>{busy ? "Please wait…" : isLogin ? "Sign in" : "Register"}</Button>
            <Button type="button" variant="outline" disabled={busy || configMissing}
              onClick={() => run(loginWithGoogle, () => nav("/dashboard", { replace: true }))}>
              Continue with Google (@ac.bd only)
            </Button>
          </form>
        </CardContent>
      </Card>
      <p className="text-center text-sm text-muted-foreground">
        {isLogin ? <>New here? <Link className="font-semibold text-primary underline" to="/register">Create an account</Link></>
                 : <>Already registered? <Link className="font-semibold text-primary underline" to="/login">Sign in</Link></>}
      </p>
    </div>
  );
}
export const Login = () => <AuthForm mode="login" />;
export const Register = () => <AuthForm mode="register" />;
