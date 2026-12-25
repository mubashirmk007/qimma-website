import {
  FileCheck2, CreditCard, Boxes, ShoppingBag, Calculator, Wallet, ReceiptText, Code2, Globe, Cpu,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  einvoice: FileCheck2,
  billing: ReceiptText,
  pos: CreditCard,
  inventory: Boxes,
  commerce: ShoppingBag,
  accounting: Calculator,
  payroll: Wallet,
  custom: Code2,
  web: Globe,
  systems: Cpu,
};

export default function SoftwareIcon({ id, className }: { id: string; className?: string }) {
  const Icon = map[id] ?? FileCheck2;
  return <Icon className={className} aria-hidden strokeWidth={1.75} />;
}
