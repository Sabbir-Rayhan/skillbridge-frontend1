"use client";

import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { User, Settings, Calendar, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TutorLayout({ children }: { children: React.ReactNode }) {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    if (!isPending) {
      if (!session) {
        router.push("/login");
      } else if ((session.user as any).role !== "tutor") {
        router.push("/"); // Kick non-tutors out
      } else {
        setIsAuthorized(true);
      }
    }
  }, [session, isPending, router]);

  if (!isAuthorized) return <div className="p-10 text-center">Loading Dashboard...</div>;

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r hidden md:block">
        <div className="p-6">
          <h2 className="text-xl font-bold text-primary">Tutor Panel</h2>
        </div>
        <nav className="space-y-1 px-4">
          <NavItem href="/tutor/dashboard" icon={<LayoutDashboard size={20} />} label="Overview" />
          <NavItem href="/tutor/profile" icon={<User size={20} />} label="My Profile" />
          <NavItem href="/tutor/bookings" icon={<Calendar size={20} />} label="My Bookings" />
          <NavItem href="/tutor/settings" icon={<Settings size={20} />} label="Settings" />
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
}

// Simple helper component for links
function NavItem({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link href={href}>
      <Button variant="ghost" className="w-full justify-start gap-3 mb-1">
        {icon}
        {label}
      </Button>
    </Link>
  );
}