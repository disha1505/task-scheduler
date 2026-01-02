import { Logo } from "@/components/ui/logo";
import { UserNav } from "./user-nav";

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />
        <UserNav />
      </div>
    </header>
  );
}
