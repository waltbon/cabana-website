"use client";

// React and Next Imports
import * as React from "react";
import { Link } from "@/i18n/navigation";

// Utility Imports
import { Menu, ArrowRightSquare, Mail, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

// Component Imports
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetHeader,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

import { mainMenu } from "@/menu.config";
import { useLocale, useTranslations } from "next-intl";
import { localizedHref } from "@/lib/localized-paths";
import { ContactLink } from "@/components/contact-link";
import { siteConfig } from "@/site.config";

export function MobileNav() {
  const [open, setOpen] = React.useState(false);
  const locale = useLocale();
  const t = useTranslations("nav");

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          className="px-0 border w-10 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 xl:hidden"
        >
          <Menu />
          <span className="sr-only">{t("openMenu")}</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="pr-0" closeLabel={t("closeMenu")}>
        <SheetHeader>
          <SheetTitle className="text-left">
            <MobileLink
              href="/"
              className="flex items-center"
              onOpenChange={setOpen}
            >
              <ArrowRightSquare className="mr-2 h-4 w-4" />
              <span>{siteConfig.site_name}</span>
            </MobileLink>
          </SheetTitle>
        </SheetHeader>
        <ScrollArea className="my-4 h-[calc(100vh-8rem)] pb-10 pl-6">
          <div className="flex flex-col space-y-3">
            <h3 className="text-small mt-6">{t("menu")}</h3>
            <Separator />
            {Object.entries(mainMenu).map(([key, item]) => {
              if (typeof item === "string") {
                return (
                  <MobileLink key={key} href={localizedHref(item, locale)} onOpenChange={setOpen}>
                    {t(key)}
                  </MobileLink>
                );
              }
              return (
                <div key={key} className="flex flex-col gap-1">
                  <p className="text-sm font-semibold text-muted-foreground">{t(key)}</p>
                  <div className="flex flex-col border-l-2 border-border pl-4">
                    {Object.entries(item.children).map(([childKey, href]) => (
                      <MobileLink
                        key={childKey}
                        href={localizedHref(href, locale)}
                        onOpenChange={setOpen}
                        className="flex min-h-11 items-center"
                      >
                        {t(childKey)}
                      </MobileLink>
                    ))}
                  </div>
                </div>
              );
            })}
            <h3 className="text-small pt-6">{t("writeUs")}</h3>
            <Separator />
            <ContactLink
            kind="email"
              value={siteConfig.site_email}
              label={t("emailLabel")}
              className="flex min-h-11 items-center gap-3 text-left text-base font-medium text-primary"
            >
              <Mail className="size-5" aria-hidden="true" />
              {siteConfig.site_email}
            </ContactLink>
            <ContactLink
            kind="phone"
              value={siteConfig.site_phone}
              label={t("phoneLabel")}
              className="flex min-h-11 items-center gap-3 text-left text-base"
            >
              <Phone className="size-5" aria-hidden="true" />
              {siteConfig.site_phone}
            </ContactLink>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}

interface MobileLinkProps {
  href: string;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
  className?: string;
}

function MobileLink({
  href,
  onOpenChange,
  className,
  children,
}: MobileLinkProps) {
  return (
    <Link
      href={href}
      onClick={() => {
        onOpenChange?.(false);
      }}
      className={cn("text-lg", className)}
    >
      {children}
    </Link>
  );
}
