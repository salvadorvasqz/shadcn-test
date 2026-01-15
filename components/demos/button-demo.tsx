import { ArrowUpRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ButtonSize() {
  return (
    <div className="flex flex-col items-start gap-8 sm:flex-row">
      <div className="flex items-start gap-2">
        <Button size="sm">Small</Button>
        <Button size="icon-sm">
          <ArrowUpRightIcon />
        </Button>
      </div>
      <div className="flex items-start gap-2">
        <Button>Default</Button>
        <Button size="icon">
          <ArrowUpRightIcon />
        </Button>
      </div>
      <div className="flex items-start gap-2">
        <Button size="lg">Large</Button>
        <Button size="icon-lg">
          <ArrowUpRightIcon />
        </Button>
      </div>
    </div>
  );
}

export function ButtonSecondary() {
  return <Button variant="secondary">Secondary</Button>;
}

export function ButtonGhost() {
  return <Button variant="ghost">Ghost</Button>;
}

export function ButtonDestructive() {
  return <Button variant="destructive">Destructive</Button>;
}
