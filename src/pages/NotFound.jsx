import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
export default function NotFound() {
  return (
    <div className="mx-auto grid max-w-xl place-items-center gap-4 px-4 py-24 text-center">
      <p className="font-display text-8xl font-extrabold text-primary">404</p>
      <h1 className="text-3xl font-bold uppercase">Page not found</h1>
      <p className="text-muted-foreground">This page does not exist. Check the address or go back to a page you know.</p>
      <Button asChild><Link to="/">Back to home</Link></Button>
    </div>
  );
}
