import Link from "next/link";
import { Logo } from "@/components/logo";

export function AppFooter() {
  return (
    <footer className="bg-secondary border-t border-border/40">
      <div className="container py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Logo />
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Resolutioneer. A product of EncryptArx (ECX).
        </p>
        <div className="flex items-center gap-4">
          <Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
            About
          </Link>
        </div>
      </div>
    </footer>
  )
}
