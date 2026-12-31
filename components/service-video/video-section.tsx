import { ChevronRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/section-heading";
import { videoSchema, getVideo, type VideoId } from "@/lib/service-videos";
import { Button } from "@/components/ui/button";
import { trazoTags } from "@/components/ui/trazo";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { VideoPlayer } from "./video-player";

type TranscriptPart = { title: string; lines: string[] };

/**
 * Service video with its text alternative and the main action of the page next
 * to it. Renders nothing when the locale has no video.
 */
export async function VideoSection({
  video,
  hasStickyCta,
}: {
  video: VideoId;
  /** The page already keeps the button in sight on phones (`StickyCTA`) */
  hasStickyCta?: boolean;
}) {
  const locale = await getLocale();
  const data = getVideo(video, locale);
  if (!data) return null;

  const [t, tPlayer] = await Promise.all([
    getTranslations(data.messages),
    getTranslations("serviceVideo"),
  ]);
  const transcript = t.raw("transcript") as TranscriptPart[];
  const schema = videoSchema(video, locale, { name: t("name"), description: t("body") });

  return (
    <section className="bg-section-slate py-16 md:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {/* On phones the button goes after the video, which ends inviting to use it */}
      <div className="container grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_44rem] lg:grid-rows-[auto_1fr]">
        <SectionHeading eyebrow={tPlayer("eyebrow")} className="lg:pt-8">
          <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
          <p className="text-[17px] text-muted-foreground md:text-lg">{t("body")}</p>
        </SectionHeading>
        <div className="flex min-w-0 flex-col gap-2 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <VideoPlayer
            id={video}
            src={data.src}
            poster={data.poster}
            title={t("name")}
            playLabel={tPlayer("play")}
            replayLabel={tPlayer("replay")}
            sizes="(min-width: 1024px) 704px, 100vw"
          />
          <p className="pt-1 text-sm text-muted-foreground md:hidden">{tPlayer("rotate")}</p>
          <details className="group">
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-sm font-medium text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none [&::-webkit-details-marker]:hidden">
              <ChevronRight
                className="size-4 shrink-0 text-primary transition-transform group-open:rotate-90 motion-reduce:transition-none"
                aria-hidden
              />
              {tPlayer("transcript")}
            </summary>
            <div className="flex flex-col gap-5 border-t pt-5 pb-2">
              {transcript.map((part) => (
                <div key={part.title} className="flex flex-col gap-1">
                  <h3 className="text-lg leading-7 text-foreground">{part.title}</h3>
                  {part.lines.map((line) => (
                    <p key={line} className="text-muted-foreground">
                      {line}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </details>
        </div>
        <Button
          asChild
          size="lg"
          className={cn(
            "sm:justify-self-start lg:col-start-1 lg:row-start-2",
            hasStickyCta && "max-sm:hidden",
          )}
        >
          <Link href={`/contact?interes=${video}`}>{tPlayer("cta")}</Link>
        </Button>
      </div>
    </section>
  );
}
