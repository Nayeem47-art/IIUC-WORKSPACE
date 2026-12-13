import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Lock, NotebookPen, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";
import catalogue from "@/data/catalogue";
import { stats } from "@/lib/catalogue";

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: 0.15 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

function Mountains({ y }) {
  const layer = (d, fill, k, extra = "") => (
    <svg viewBox="0 0 1440 400" preserveAspectRatio="none" className={`absolute inset-x-0 bottom-0 h-[55%] w-full ${extra}`} style={{ transform: `translateY(${y * k}px)` }} aria-hidden="true">
      <path d={d} fill={fill} />
    </svg>
  );
  return (
    <>
      {layer("M0 220 L180 120 L330 200 L520 70 L700 210 L880 110 L1060 220 L1240 130 L1440 210 V400 H0Z", "#16212d", 0.25, "drift")}
      {layer("M0 280 L160 200 L320 270 L560 150 L760 280 L980 180 L1200 290 L1440 220 V400 H0Z", "#101923", 0.45)}
      {layer("M0 340 L220 270 L420 330 L700 240 L960 335 L1220 260 L1440 330 V400 H0Z", "#0b1118", 0.7)}
    </>
  );
}

export default function Landing() {
  const { canEnter } = useAuth();
  const [y, setY] = useState(0);
  const raf = useRef(0);
  useReveal();
  useEffect(() => {
    const on = () => { cancelAnimationFrame(raf.current); raf.current = requestAnimationFrame(() => setY(Math.min(window.scrollY, 700))); };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#1b2c3d] via-[#0f1a26] to-[#0b1118]">
        <div className="absolute left-1/2 top-[14%] h-40 w-40 -translate-x-1/2 rounded-full bg-primary/30 blur-3xl" style={{ transform: `translate(-50%, ${y * 0.3}px)` }} aria-hidden="true" />
        <Mountains y={y} />
        <div className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-center px-4 pb-40 pt-20">
          <p className="rise text-sm font-semibold tracking-widest text-primary" style={{ animationDelay: ".1s" }}>International Islamic University, Chattogram</p>
          <h1 className="rise mt-3 max-w-4xl text-6xl font-extrabold uppercase leading-[.95] md:text-8xl" style={{ animationDelay: ".25s" }}>Your campus.<br />Your notes.<br /><span className="text-primary">One workspace.</span></h1>
          <p className="rise mt-6 max-w-xl text-lg text-foreground/80" style={{ animationDelay: ".45s" }}>Browse every bachelor course by faculty, department and semester, and keep private notes for each one.</p>
          <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: ".6s" }}>
            {canEnter ? (
              <Button asChild size="lg"><Link to="/dashboard">Open dashboard <ArrowRight className="h-4 w-4" /></Link></Button>
            ) : (
              <>
                <Button asChild size="lg"><Link to="/login">Sign in <ArrowRight className="h-4 w-4" /></Link></Button>
                <Button asChild size="lg" variant="outline"><Link to="/register">Create account</Link></Button>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="reveal text-4xl font-extrabold uppercase md:text-5xl">Built for students</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            [Lock, "Private and verified", "Sign in only with a verified @ac.bd email. Your notes are locked to your account."],
            [Layers, `${stats.courses} courses, organised`, `${stats.departments} departments, semesters 1 to 8, with electives listed in full.`],
            [NotebookPen, "Notes by course", "Add, edit and delete notes under the exact course you are studying."],
          ].map(([Icon, t, d], i) => (
            <Card key={t} className="reveal" style={{ transitionDelay: `${i * 120}ms` }}>
              <CardHeader><Icon className="h-6 w-6 text-primary" /><CardTitle className="mt-2">{t}</CardTitle></CardHeader>
              <CardContent><CardDescription>{d}</CardDescription></CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-card/40 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="reveal text-4xl font-extrabold uppercase md:text-5xl">Faculties &amp; departments</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {catalogue.map((f, i) => (
              <Card key={f.name} className="reveal" style={{ transitionDelay: `${(i % 2) * 120}ms` }}>
                <CardHeader><CardTitle>{f.name}</CardTitle></CardHeader>
                <CardContent><ul className="grid gap-1 text-sm text-muted-foreground">{f.departments.map((d) => <li key={d.name}>{d.name}</li>)}</ul></CardContent>
              </Card>
            ))}
          </div>
          {!canEnter && <div className="reveal mt-10 text-center"><Button asChild size="lg"><Link to="/register">Start with your campus email</Link></Button></div>}
        </div>
      </section>
    </>
  );
}
