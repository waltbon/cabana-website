"use client";

import { Section, Container } from "@/components/craft";
import { FadeIn } from "@/components/animations";

export function HeroSection() {
  return (
    <Section className="bg-section-dark py-32">
      <Container className="max-w-7xl px-6">
        <FadeIn>
          <div className="flex flex-col items-center gap-5 text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-cabana-green">
              Únase al equipo
            </span>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl lg:leading-[1.05]">
              Trabaje en proyectos de{" "}
              <span className="text-gradient-cabana">datos, software{"\u00a0"}e{"\u00a0"}IA</span>
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
              Construimos soluciones que nuestros clientes usan todos los días
              en su operación. Trabajamos en equipo y con estándares altos.
              Conozca las posiciones abiertas.
            </p>
          </div>
        </FadeIn>
      </Container>
    </Section>
  );
}
