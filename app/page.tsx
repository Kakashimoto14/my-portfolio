import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Device, Stage } from "@/components/Stage";
import { featured, services, steps } from "@/data/home";
import { getProject, projects } from "@/data/projects";
import { site } from "@/data/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  alternateName: [site.name, site.alias],
  url: site.url,
  jobTitle: "Web, systems and app developer",
  sameAs: [site.github],
};

const heading = "display text-[clamp(1.875rem,1.4rem+1.9vw,2.75rem)]";
const textLink = "hover:text-paper underline decoration-edge underline-offset-4 transition-colors";

/** The three products in the introduction. The desktop screen gives way on phones. */
const lineup = [
  { slug: "suweldopulse", screen: 0, className: "" },
  { slug: "classsync", screen: 0, className: "max-sm:hidden" },
  { slug: "ironpulse", screen: 1, className: "" },
];

/** Screens that the featured previews above don't already show. */
const moreScreens = projects.flatMap((project) =>
  project.screens
    .filter((_, index) => !(featured.some((slug) => slug === project.slug) && project.cover.includes(index)))
    .map((screen) => ({ project, screen })),
);

export default function HomePage() {
  return (
    <div className="flex flex-col gap-24 lg:gap-36">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />

      <section aria-labelledby="intro" className="flex flex-col gap-10 pt-4 lg:gap-12 lg:pt-8">
        <div className="grid items-end gap-x-14 gap-y-6 lg:grid-cols-[8fr_5fr]">
          <h1 id="intro" className="display text-[clamp(2.5rem,1.3rem+5.2vw,5.25rem)]">
            I build the system <span className="text-accent">your business runs on.</span>
          </h1>
          <div>
            <p className="text-soft max-w-[50ch] text-lg">
              I&rsquo;m {site.name}, a web, systems and app developer in {site.location}. Bookings, payroll, sales and
              scheduling, on the web and on Android.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact?for=project" className="button button-solid">
                Start a project
              </Link>
              <a href="#work" className="button">
                See the work
              </a>
            </div>
            <p className="text-soft mt-4">Available for freelance projects and internships.</p>
          </div>
        </div>
        <div className="lineup enter">
          {lineup.map(({ slug, screen, className }) => {
            const item = getProject(slug)?.screens[screen];
            return item && <Device key={slug} screen={item} eager className={className} />;
          })}
        </div>
      </section>

      <section id="work" aria-labelledby="work-title" className="scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <h2 id="work-title" className={heading}>
            Recent work
          </h2>
          <Link href="/work" className="button">
            See all projects
          </Link>
        </div>
        <ul className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {featured
            .flatMap((slug) => getProject(slug) ?? [])
            .map((project) => (
              <li key={project.slug}>
                <Link href={`/work/${project.slug}`} className="group block">
                  <Stage
                    project={project}
                    className="group-hover:border-accent aspect-[4/3] transition-colors duration-200"
                  />
                  <h3 className="mt-5 text-xl font-semibold">{project.name}</h3>
                  <p className="text-soft mt-1 max-w-[56ch]">{project.summary}</p>
                </Link>
              </li>
            ))}
        </ul>
      </section>

      <section aria-labelledby="screens-title" className="-mt-6 lg:-mt-14">
        <h2 id="screens-title" className={heading}>
          More from inside <span className="text-accent">the apps</span>
        </h2>
        {/* Scrolls sideways on its own, and never takes over the page's vertical scroll. */}
        <ul className="border-line bg-panel mt-8 flex snap-x scroll-px-5 gap-5 overflow-x-auto rounded-[0.875rem] border p-5">
          {moreScreens.map(({ project, screen }) => (
            <li key={screen.src} className="shrink-0 snap-start">
              <Link href={`/work/${project.slug}`} className="group block">
                <Image
                  src={screen.src}
                  alt={screen.alt}
                  width={screen.width}
                  height={screen.height}
                  sizes="(min-width: 64rem) 40rem, 28rem"
                  className="border-line group-hover:border-accent h-64 w-auto rounded-lg border transition-colors sm:h-80 lg:h-96"
                />
                <span className="mt-3 block">
                  <span className="font-semibold">{project.name}</span> <span className="text-soft">{screen.label}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="services-title" className="grid gap-x-14 gap-y-8 lg:grid-cols-[5fr_8fr]">
        <h2 id="services-title" className={heading}>
          What I can build for you
        </h2>
        <ul className="border-line border-t">
          {services.map((service) => (
            <li key={service.name} className="border-line border-b py-6">
              <h3 className="text-xl font-semibold">{service.name}</h3>
              <p className="text-soft mt-2 max-w-[62ch]">{service.body}</p>
              <p className="text-dim mt-3">
                Built before:{" "}
                {service.proof
                  .flatMap((slug) => getProject(slug) ?? [])
                  .map((project, index) => (
                    <span key={project.slug}>
                      {index > 0 && ", "}
                      <Link href={`/work/${project.slug}`} className={`text-accent ${textLink}`}>
                        {project.name}
                      </Link>
                    </span>
                  ))}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="process-title">
        <h2 id="process-title" className={heading}>
          How a project goes
        </h2>
        <ol className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.name} className="border-accent border-t-2 pt-5">
              <span aria-hidden="true" className="display text-accent text-3xl">
                {index + 1}
              </span>
              <h3 className="mt-3 text-xl font-semibold">{step.name}</h3>
              <p className="text-soft mt-2 max-w-[44ch]">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="start-title" className="bg-plum rounded-[0.875rem] px-6 py-12 sm:px-10 lg:px-16 lg:py-20">
        <h2 id="start-title" className="display max-w-[16ch] text-[clamp(2.25rem,1.4rem+3.6vw,4.25rem)]">
          What do you <span className="text-[#c9b0ff]">need built?</span>
        </h2>
        <div className="mt-10 grid gap-10 md:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="text-xl font-semibold">You have a project</h3>
            <p className="mt-2 max-w-[46ch] text-[#d9d0ee]">
              Tell me what your team does by hand today. I&rsquo;ll reply with questions and a first idea of the scope.
            </p>
            <Link href="/contact?for=project" className="button button-solid mt-5">
              Start a project
            </Link>
          </div>
          <div>
            <h3 className="text-xl font-semibold">You have an internship</h3>
            <p className="mt-2 max-w-[46ch] text-[#d9d0ee]">
              I&rsquo;m a third-year BSIT student at Colegio de Montalban, TESDA CSS NC II certified. My
              code is on GitHub for you to read.
            </p>
            <Link href="/contact?for=internship" className="button mt-5 border-[#a99bd0]">
              Talk about an internship
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-line text-soft -mt-10 flex flex-wrap items-center gap-x-7 border-t pt-4 lg:-mt-20">
        <span className="text-paper mr-auto inline-flex min-h-11 items-center">{site.fullName}</span>
        {[
          { label: site.email, href: `mailto:${site.email}` },
          { label: site.phone.display, href: site.phone.href },
          { label: "GitHub", href: site.github },
          { label: "Facebook", href: site.facebook },
        ].map((link) => (
          <a key={link.href} href={link.href} className={`inline-flex min-h-11 items-center ${textLink}`}>
            {link.label}
          </a>
        ))}
      </footer>
    </div>
  );
}
