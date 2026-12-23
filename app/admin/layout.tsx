import { FactoryShell } from "./components/shell";
import "./factory.css";

export const metadata = { title: "Завод · vibecoding.tech" };

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <FactoryShell>{children}</FactoryShell>;
}
