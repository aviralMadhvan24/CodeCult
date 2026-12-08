import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { Github, Linkedin } from './ui/BrandIcons';
import { socials } from '../data/content';
import { MagneticButton } from './ui/MagneticButton';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

/* Only the channels that exist in `socials` are shown — no dead links. */
const LINKS = [
  { key: 'github', icon: Github, label: 'GitHub', value: '/aviralMadhvan24/CodeCult' },
  { key: 'linkedin', icon: Linkedin, label: 'LinkedIn', value: 'our page' },
  { key: 'discord', icon: MessageCircle, label: 'Discord', value: 'join the server' },
  { key: 'email', icon: Mail, label: 'Email', value: socials.email?.replace('mailto:', '') },
].filter((l) => socials[l.key]);

const STEPS = [
  {
    n: '01',
    title: 'Read the repo',
    body: 'Everything we build is public, including the mistakes. Start with the Vaygo plan.',
  },
  {
    n: '02',
    title: 'Open an issue',
    body: 'Tell us what you want to work on, or pick something already filed. No experience assumed.',
  },
  {
    n: '03',
    title: 'Show up to a lab',
    body: 'We meet on campus and build together. You leave with a console tab open and something running.',
  },
];

export function Join() {
  return (
    <section id="join" aria-labelledby="join-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="grad-border relative overflow-hidden rounded-3xl border border-line bg-ink-2/50 p-7 sm:p-10 lg:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber/[0.09] blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cyan/[0.08] blur-[90px]"
          />

          <div className="relative grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-8">
              <SectionHeading
                id="join-title"
                kicker="join the cult"
                title="Want to build with us?"
                sub="No prior AWS experience required — only a willingness to break things in a sandbox account and write down why. The club is new, so there is no waiting list: if you want in, you are in."
              />

              <Reveal delay={0.1}>
                <MagneticButton href={socials.github} variant="primary">
                  <Github className="h-4 w-4" aria-hidden="true" />
                  See the code on GitHub
                </MagneticButton>
              </Reveal>

              <Reveal stagger={0.07} delay={0.14} as="ul" className="grid gap-2.5">
                {LINKS.map(({ key, icon: Icon, label, value }) => {
                  const href = socials[key];
                  return (
                    <Reveal.Item as="li" key={label}>
                      <a
                        href={href}
                        target={href.startsWith('mailto') ? undefined : '_blank'}
                        rel="noreferrer noopener"
                        className="group flex items-center gap-3 rounded-xl border border-line bg-white/[0.02] px-4 py-3 transition-colors duration-300 hover:border-amber/40 hover:bg-amber/[0.05]"
                      >
                        <Icon className="h-4 w-4 shrink-0 text-amber" aria-hidden="true" />
                        <span className="min-w-0 flex-1">
                          <span className="mono-label block text-mist/50">{label}</span>
                          <span className="block truncate text-sm text-chalk">{value}</span>
                        </span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 text-mist transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber"
                          aria-hidden="true"
                        />
                      </a>
                    </Reveal.Item>
                  );
                })}
              </Reveal>
            </div>

            {/* how it works — a form would need a backend we do not have yet */}
            <Reveal delay={0.12}>
              <div className="rounded-2xl border border-line bg-ink/40 p-6 sm:p-7">
                <p className="mono-label text-cyan">// how to join</p>
                <ol className="mt-6 space-y-6">
                  {STEPS.map((s) => (
                    <li key={s.n} className="flex gap-4">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 font-mono text-sm font-semibold text-amber/80"
                      >
                        {s.n}
                      </span>
                      <span>
                        <span className="block font-display text-base font-semibold tracking-tight text-chalk">
                          {s.title}
                        </span>
                        <span className="mt-1.5 block text-sm leading-relaxed text-mist">
                          {s.body}
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
