import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { learningNow } from "@/lib/site-data";

export function CurrentlyLearningSection() {
  return (
    <section id="learning" className="scroll-mt-24 py-20" aria-labelledby="learning-title">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <SectionHeader
            eyebrow="Currently Learning"
            title="Always Evolving"
            subtitle="Areas I am actively exploring to sharpen my product and engineering capabilities."
          />
        </SectionReveal>

        <SectionReveal delay={0.05}>
          <div id="learning-title" className="premium-card rounded-2xl p-6 lg:p-8">
            <ul className="flex flex-wrap gap-3">
              {learningNow.map((item) => (
                <li key={item} className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-text-primary">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
