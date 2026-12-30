import Image from "next/image";

interface DirectorInviteProps {
  quote: string;
  name: string;
  role: string;
  photoAlt: string;
}

/** Portrait and a short invitation in the director's own words (design: CH-contacto-breve). */
export function DirectorInvite({ quote, name, role, photoAlt }: DirectorInviteProps) {
  return (
    <figure className="flex items-center gap-4 border-t border-white/15 pt-5 lg:gap-5 lg:pt-7">
      <Image
        src="/walter-bonilla-b.png"
        alt={photoAlt}
        width={96}
        height={96}
        className="size-18 shrink-0 rounded-full object-cover lg:size-24"
      />
      <div className="flex flex-col gap-2">
        <blockquote className="text-[17px] font-semibold leading-snug text-white lg:text-xl">
          “{quote}”
        </blockquote>
        <figcaption className="text-sm text-slate-300 lg:text-base">
          {name}, {role}
        </figcaption>
      </div>
    </figure>
  );
}
