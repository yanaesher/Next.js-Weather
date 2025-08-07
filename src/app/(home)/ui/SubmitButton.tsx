import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { useFormStatus } from "react-dom";

export function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit">
      <Search className={`w-5 h-5 ${pending ? "animate-spin" : ""} `} />
    </Button>
  );
}
