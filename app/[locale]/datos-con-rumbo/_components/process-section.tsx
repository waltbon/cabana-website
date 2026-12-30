import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/section-heading";
import { trazoTags } from "@/components/ui/trazo";
import { BoardImage } from "./board-image";

type Step = { title: string; body: string };

/** Steps (by index in `process.steps`) next to the board zone where they happen. */
const zones = [
  { steps: [0], src: "zona-2-casos", width: 1600, height: 1257, imageClassName: "lg:max-w-104" },
  { steps: [1, 2], src: "zona-3-camino", width: 1600, height: 883 },
  { steps: [3], src: "zona-4-caminos", width: 1600, height: 608 },
  { steps: [4], src: "zona-5-decision", width: 1600, height: 1671, imageClassName: "lg:max-w-100" },
];

export async function ProcessSection() {
  const t = await getTranslations("datosConRumbo.process");
  const steps = t.raw("steps") as Step[];

  return (
    <section className="bg-cabana-light py-16 md:py-24">
      <div className="container flex flex-col gap-8 md:gap-16">
        <SectionHeading eyebrow={t("eyebrow")}>
          <h2 className="max-w-3xl text-foreground">{t.rich("title", trazoTags)}</h2>
          <p className="max-w-3xl text-lg text-foreground">{t("intro")}</p>
        </SectionHeading>
        <ul className="flex flex-col gap-10 md:gap-14">
          {zones.map(({ steps: indexes, src, ...image }) => (
            <li
              key={src}
              className="grid gap-6 lg:grid-cols-[1fr_44rem] lg:items-center lg:gap-16"
            >
              <div className="flex flex-col gap-6">
                {indexes.map((i) => (
                  <div key={i} className="flex gap-4 md:gap-7">
                    <span className="w-7 shrink-0 text-4xl leading-none font-bold text-primary md:w-8 md:text-5xl md:leading-none">
                      {i + 1}
                    </span>
                    <div className="flex flex-col gap-2">
                      <h3 className="text-xl leading-7 text-foreground md:text-2xl">
                        {steps[i].title}
                      </h3>
                      <p className="text-foreground md:text-lg">{steps[i].body}</p>
                    </div>
                  </div>
                ))}
              </div>
              <BoardImage src={`/datos-con-rumbo/${src}.webp`} {...image} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
