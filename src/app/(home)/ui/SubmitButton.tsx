import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

export function SubmitButton() {
  return (
    <Button type="submit">
      <Search className="w-4 h-4" />
    </Button>
  );
}
