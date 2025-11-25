import Link from "next/link";
import { Github, Linkedin, Twitter } from "lucide-react";
import { Logo } from "@/components/logo";
import { Separator } from "@/components/ui/separator";

const socialLinks = [
  { icon: Twitter, href: "#", name: "Twitter" },
  { icon: Github, href: "#", name: "GitHub" },
  { icon: Linkedin, href: "#", name: "LinkedIn" },
];

export function AppFooter() {
  return (
    <footer className="bg-secondary border-t border-border/40">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-12 flex justify-center">
          <div className="space-y-4 text-center">
            <Logo className="justify-center"/>
            <p className="text-muted-foreground text-sm max-w-xs mx-auto">
              Effortless video compression for everyone. Powered by EncryptArx (ECX).
            </p>
            <div className="flex space-x-4 justify-center">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  className="text-muted-foreground hover:text-foreground"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <Separator className="bg-border/60" />

        <div className="py-6 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} EncryptArx (ECX). All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Resolutioneer</span> is a product of EncryptArx.
          </p>
        </div>
      </div>
    </footer>
  );
}
