import { Card, CardContent, CardDescription } from "@/components/ui/card";
export default function SummaryCard({ icon: Icon, label, value, hint }) {
  return (
    <Card>
      <CardContent className="flex items-start gap-4 p-5">
        <span className="rounded-md bg-primary/15 p-2.5 text-primary"><Icon className="h-5 w-5" /></span>
        <div className="min-w-0">
          <CardDescription>{label}</CardDescription>
          <p className="font-display text-4xl font-extrabold leading-none">{value}</p>
          {hint && <p className="mt-1 truncate text-xs text-muted-foreground">{hint}</p>}
        </div>
      </CardContent>
    </Card>
  );
}
