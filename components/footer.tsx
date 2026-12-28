import { LinkedInIcon } from "@/components/icons/linkedin";
import { Link } from "@/i18n/navigation";
import { ContactLink } from "@/components/contact-link";
import { ServiceLink } from "@/components/service-link";
import { Section, Container } from "@/components/craft";
import { siteConfig } from "@/site.config";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { localizedHref } from "@/lib/localized-paths";

// Footer navigation link keys
const footerLinkKeys = [
  { key: "rutaDatosIa", href: "/ruta-de-datos-e-ia" },
  { key: "whatWeDo", href: "/lo-que-hacemos" },
  // { key: "caseStudies", href: "/case-studies" },
  { key: "about", href: "/como-trabajamos" },
  { key: "blog", href: "/posts" },
  { key: "contact", href: "/contact" },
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
          {/* Main row: logo · navigation · contact + social */}
          <div className="flex flex-col gap-6 py-8 xl:flex-row xl:items-center xl:justify-between">
            <Link href="/" className="block shrink-0">
              <Image
                src="/logo-horizontal-dark.svg"
                alt={siteConfig.site_name}
                width={120}
                height={80}
                className="h-8 w-auto"
              />
            </Link>

            <nav className="grid grid-cols-2 gap-x-4 gap-y-3 md:flex md:gap-8">
              {footerLinkKeys.map((link) => (
                <ServiceLink key={link.href} href={localizedHref(link.href, locale)} className={mutedLink}>
                  {t(`links.${link.key}`)}
                </ServiceLink>
              ))}
            </nav>

            <div className="flex items-center justify-between gap-6 xl:justify-end">
              <div className="flex flex-col gap-1 md:flex-row md:gap-6">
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
              </div>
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
