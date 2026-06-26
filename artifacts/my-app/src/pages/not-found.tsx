import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="text-center max-w-md">
        <p className="font-serif text-8xl font-bold text-primary/20 mb-6">404</p>
        <h1 className="font-serif text-3xl font-bold text-foreground mb-4">
          Lost on the trail?
        </h1>
        <p className="text-muted-foreground mb-8">
          The page you're looking for has wandered off. Let's get you back to
          base camp.
        </p>
        <Button asChild size="lg">
          <Link href="/">
            <Home size={16} className="mr-2" /> Back to Home
          </Link>
        </Button>
      </div>
    </main>
  );
}
