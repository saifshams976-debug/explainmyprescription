import { Link } from "@tanstack/react-router";
import { Building2, LayoutDashboard, BarChart3, Receipt, Settings, ShieldCheck, ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import type { ReactNode } from "react";

export function BusinessWorkspace({ title, section, owner = false, children }: { title: string; section: string; owner?: boolean; children: ReactNode }) {
  const links = owner ? [
    { to: "/admin", label: "Overview", icon: LayoutDashboard },
    { to: "/admin/pharmacies", label: "Pharmacies", icon: Building2 },
    { to: "/admin/revenue", label: "Revenue", icon: BarChart3 },
    { to: "/admin/pricing", label: "Pricing", icon: Receipt },
  ] as const : [
    { to: "/pharmacy", label: "Overview", icon: LayoutDashboard },
    { to: "/pharmacy/analytics", label: "Analytics", icon: BarChart3 },
    { to: "/pharmacy/billing", label: "Billing", icon: Receipt },
    { to: "/pharmacy/settings", label: "Settings", icon: Settings },
  ] as const;
  return <div className="min-h-screen bg-background">
    <SiteHeader />
    <main className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-16">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
        <div className="flex items-center gap-3"><div className="size-11 rounded-lg bg-primary-soft text-primary flex items-center justify-center">{owner ? <ShieldCheck className="size-6" /> : <Building2 className="size-6" />}</div><div><p className="text-xs text-muted-foreground">Knowdose {owner ? "owner" : "pharmacy"}</p><h1 className="text-2xl font-semibold">{title}</h1></div></div>
        <span className="inline-flex items-center gap-2 text-xs rounded-full bg-warning-soft text-warning-foreground px-3 py-1.5"><span className="size-1.5 rounded-full bg-warning" />Payments inactive</span>
      </div>
      <div className="grid gap-7 lg:grid-cols-[180px_minmax(0,1fr)]">
        <aside className="min-w-0"><nav aria-label={owner ? "Owner navigation" : "Pharmacy navigation"} className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-1">
          {links.map(({ to, label, icon: Icon }) => <Button key={to} asChild variant={section === label ? "secondary" : "ghost"} className={`justify-start h-10 ${section === label ? "text-primary" : "text-muted-foreground"}`}><Link to={to} aria-current={section === label ? "page" : undefined}><Icon />{label}</Link></Button>)}
        </nav><div className="hidden lg:block border-t border-border mt-6 pt-5"><Button asChild variant="ghost" className="text-muted-foreground"><Link to="/"><ArrowLeft />Patient app</Link></Button>{!owner && <Button asChild variant="ghost" className="text-muted-foreground mt-2"><Link to="/admin"><ShieldCheck />Owner access</Link></Button>}</div></aside>
        <div className="min-w-0">{children}</div>
      </div>
    </main>
  </div>;
}