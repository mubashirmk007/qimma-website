import { FileCheck2, CreditCard, Boxes, ShoppingBag, Calculator, Wallet, type LucideIcon } from "lucide-react";

const map: Record<string, LucideIcon> = {
  einvoice: FileCheck2,
  pos: CreditCard,
  inventory: Boxes,
  commerce: ShoppingBag,
  accounting: Calculator,
  payroll: Wallet,
};

export default function SoftwareIcon({ id, className }: { id: string; className?: string }) {
  const Icon = map[id] ?? FileCheck2;
  return <Icon className={className} aria-hidden strokeWidth={1.75} />;
}
