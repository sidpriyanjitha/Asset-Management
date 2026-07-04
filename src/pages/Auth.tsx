import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../components/ui/Button";

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@assetforge.demo");
  function login() {
    localStorage.setItem("assetforge-auth", email);
    toast.success("Signed in to demo workspace");
    navigate("/");
  }
  return <AuthFrame title="Welcome back" subtitle="Access the AssetForge Pro demo workspace."><input className="field" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" /><input className="field" type="password" defaultValue="AssetForge123!" placeholder="Password" /><Button onClick={login} className="w-full">Sign in</Button><Button variant="secondary" onClick={login} className="w-full">Continue with demo workspace</Button><div className="flex justify-between text-sm"><Link to="/register">Create account</Link><Link to="/forgot-password">Forgot password?</Link></div></AuthFrame>;
}

export function Register() {
  return <AuthFrame title="Create workspace" subtitle="Register a portfolio demo tenant backed by Supabase Auth."><input className="field" placeholder="Full name" /><input className="field" placeholder="Work email" /><input className="field" type="password" placeholder="Password" /><Button onClick={() => toast.success("Registration placeholder submitted")} className="w-full">Register</Button><Link className="text-sm" to="/login">Back to login</Link></AuthFrame>;
}

export function ForgotPassword() {
  return <AuthFrame title="Reset access" subtitle="Supabase password recovery flow placeholder."><input className="field" placeholder="Work email" /><Button onClick={() => toast.success("Reset email placeholder sent")} className="w-full">Send reset link</Button><Link className="text-sm" to="/login">Back to login</Link></AuthFrame>;
}

function AuthFrame({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <main className="grid min-h-screen place-items-center px-4">
      <div className="w-full max-w-md rounded-lg border border-white/70 bg-white/80 p-6 shadow-panel backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/70">
        <div className="mb-6 flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-lg bg-slate-950 text-white dark:bg-white dark:text-slate-950"><ShieldCheck className="h-5 w-5" /></div><div><h1 className="text-xl font-black">{title}</h1><p className="text-sm text-slate-500">{subtitle}</p></div></div>
        <div className="grid gap-3">{children}</div>
      </div>
    </main>
  );
}
