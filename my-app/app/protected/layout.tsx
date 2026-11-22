import { OrionHeader } from "@/components/orion/header";
import { OrionSidebar } from "@/components/orion/sidebar";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="orion-shell">
      <OrionHeader />

      <div className="orion-body">
        <OrionSidebar />
        <section className="orion-content">{children}</section>
      </div>
    </main>
  );
}
