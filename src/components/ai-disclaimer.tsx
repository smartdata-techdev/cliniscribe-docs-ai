import { AlertTriangle } from "lucide-react";

export function AIDisclaimer({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-start gap-3 rounded-lg border border-warning/40 bg-warning/10 px-4 py-3 text-sm text-warning-foreground ${className}`}
    >
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
      <p className="text-foreground/80">
        <span className="font-medium text-foreground">AI Disclaimer:</span>{" "}
        AI-generated content is a draft and must be reviewed, edited, and
        approved by a licensed doctor before final use.
      </p>
    </div>
  );
}
