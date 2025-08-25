import TalentCard from "./TalentCard";
import { Talent } from "@/lib/types";

export default function TalentGrid({ items }: { items: Talent[] }) {
  if (!items?.length) return <p>No talent found.</p>;
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((t) => <TalentCard key={t.id} t={t} />)}
    </div>
  );
}