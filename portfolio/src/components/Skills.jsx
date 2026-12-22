import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { skills } from "../data/content";

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Skills"
            title="Tools I build with."
          />
        </Reveal>

        {[
          { title: 'Languages & foundations', names: ['Java', 'C', 'Python', 'JavaScript'] },
          { title: 'Web & app development', names: ['HTML', 'CSS', 'React', 'Dart', 'Flutter'] },
          { title: 'Tools & platforms', names: ['Oracle', 'GitHub', 'Vercel', 'Canva'] },
        ].map((group) => (
        <div key={group.title} className="mt-10 first:mt-12">
          <h3 className="mb-4 flex items-center gap-3 text-[15px] font-medium text-ink/80"><span className="h-2 w-2 rounded-full bg-accent-secondary" aria-hidden="true" />{group.title}</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {skills.filter((skill) => group.names.includes(skill.name)).map((skill, i) => {
            const Icon = skill.icon;

            return (
              <Reveal key={skill.name} delay={i * 35}>
                <div
                  className="
                    group
                    surface-card skill-card interactive-card
                    p-5 sm:p-6
                    flex
                    flex-col
                    items-center
                    justify-center
                    gap-4
                    transition-all
                    duration-300
                    hover:-translate-y-1
                  "
                >
                  <div
                    className="
                      flex
                      h-14
                      w-14
                      items-center
                      justify-center
                      rounded-xl
                      bg-mist
                      transition-all
                      duration-300
                      group-hover:bg-accent-tint
                      group-hover:scale-110
                    "
                  >
                    <Icon
  size={30}
  style={{ color: skill.color }}
/>
                  </div>

                  <h3 className="text-sm font-semibold text-ink">
                    {skill.name}
                  </h3>
                </div>
              </Reveal>
            );
          })}
          </div>
        </div>
        ))}
      </div>
    </section>
  );
}
