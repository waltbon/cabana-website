import { LinkedInIcon } from "@/components/icons/linkedin";
import { Link } from "@/i18n/navigation";
import { ContactLink } from "@/components/contact-link";
import { GuideDownloadLink } from "@/components/service-guide/guide-download-link";
import { Section, Container } from "@/components/craft";
import { siteConfig } from "@/site.config";
import { services } from "@/menu.config";
import Image from "next/image";
import { Download } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { localizedHref } from "@/lib/localized-paths";
import { getGuide, type GuideId } from "@/lib/service-guides";
import { cn } from "@/lib/utils";

// Link columns. Keys are texts of `footer.links`; guides show only in Spanish.
const columns: { key: string; guides?: GuideId[]; links: Record<string, string> }[] = [
  { key: "services", links: services },
  {
    key: "resources",
    guides: ["ruta-datos-ia", "ai-first-move", "datos-con-rumbo"],
    links: { blog: "/posts" },
  },
  {
    key: "company",
    links: {
      whatWeDo: "/lo-que-hacemos",
      about: "/como-trabajamos",
      contact: "/contact",
    },
  },
];

// Social media links
const socialLinks = [
  {
    key: "linkedin",
    href: "https://linkedin.com/company/cabanadata",
    icon: LinkedInIcon,
  },
];

export const Footer = () => {
  const t = useTranslations("footer");
  const locale = useLocale();
  const currentYear = new Date().getFullYear();
  const mutedLink = "text-sm text-slate-300 transition-colors hover:text-white";

  return (
    <footer className="bg-cabana-dark">
      <Section className="py-0 md:py-0">
        <Container className="max-w-7xl px-6">
          {/* Brand and contact · link columns */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 py-8 md:py-12 lg:grid-cols-4 lg:gap-12">
            <div className="col-span-2 flex flex-col items-start gap-3 lg:col-span-1">
              <Link href="/" className="block">
                <Image
                  src="/logo-horizontal-dark.svg"
                  alt={siteConfig.site_name}
                  width={120}
                  height={80}
                  className="h-8 w-auto"
                />
              </Link>
              <ContactLink
                kind="email"
                value={siteConfig.site_email}
                label={t("email")}
                className={mutedLink}
              >
                {siteConfig.site_email}
              </ContactLink>
              <ContactLink
                kind="phone"
                value={siteConfig.site_phone}
                label={t("phone")}
                className={mutedLink}
              >
                {siteConfig.site_phone}
              </ContactLink>
              {socialLinks.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white transition-colors hover:text-cabana-green"
                  aria-label={t(`social.${social.key}`)}
                >
                  <social.icon className="size-5" />
                </a>
              ))}
            </div>

            {columns.map(({ key, guides = [], links }) => (
              <nav
                key={key}
                aria-labelledby={`footer-${key}`}
                // On phones the guide names need the full width, below the other two
                className={cn(
                  "flex flex-col gap-3",
                  key === "resources" && "order-last col-span-2 lg:order-none lg:col-span-1",
                )}
              >
                <p id={`footer-${key}`} className="text-sm font-bold text-white">
                  {t(`columns.${key}`)}
                </p>
                <ul className="flex flex-col gap-3 text-sm">
                  {guides.map((id) => {
                    const guide = getGuide(id, locale);
                    return (
                      guide && (
                        <li key={id}>
                          <GuideDownloadLink
                            guide={id}
                            href={guide.href}
                            section="footer"
                            className={cn(mutedLink, "inline-flex items-center gap-2")}
                          >
                            <Download
                              className="size-3.5 shrink-0 text-cabana-green"
                              aria-hidden
                            />
                            {t(`guides.${id}`)}
                          </GuideDownloadLink>
                        </li>
                      )
                    );
                  })}
                  {Object.entries(links).map(([linkKey, href]) => (
                    <li key={linkKey}>
                      <Link href={localizedHref(href, locale)} className={mutedLink}>
                        {t(`links.${linkKey}`)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          {/* Legal strip */}
          <div className="flex flex-col gap-1 border-t border-white/10 py-4 text-xs text-slate-400 md:flex-row md:items-center md:justify-between">
            <p>
              &copy; {currentYear} {siteConfig.site_domain.replace("https://", "")} ·{" "}
              {t("location")} 🇨🇷
            </p>
            <Link href="/privacidad" className="transition-colors hover:text-white">
              {t("privacy")}
            </Link>
          </div>
        </Container>
      </Section>
    </footer>
  );
};
