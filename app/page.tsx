import type { Metadata } from "next";
import Link from "next/link";
import { Archive } from "@/components/home/Archive";
import { CopyEmail } from "@/components/home/CopyEmail";
import { Hero } from "@/components/home/Hero";
import { PayDemo } from "@/components/home/PayDemo";
import { Process } from "@/components/home/Process";
import { Services } from "@/components/home/Services";
import { SolverDemo } from "@/components/home/SolverDemo";
import { LightWord } from "@/components/motion/LightWord";
import { MotionToggle } from "@/components/motion/MotionToggle";
import { archiveOrder, evidence, heroApps, services, steps } from "@/data/home";
import { getProject } from "@/data/projects";
import { site } from "@/data/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  alternateName: [site.name, site.alias],
  url: site.url,
  jobTitle: "Web, systems and app developer",
  sameAs: [site.linkedin, site.github],
};

const apps = heroApps.flatMap((app) => {
  const project = getProject(app.slug);
  const image = project?.screens[app.screen];
  return project && image
    ? [{ name: project.name, kind: project.kind, src: image.src, href: `/work/${app.slug}` }]
    : [];
});

const archive = archiveOrder.flatMap((slug) => getProject(slug) ?? []);

const panels = services.flatMap(({ name, body, proof, screen }) => {
  const image = getProject(screen.slug)?.screens[screen.index];
  if (!image) return [];
  return [
    {
      name,
      body,
      screen: image,
      proof: proof.flatMap((slug) => {
        const project = getProject(slug);
        return project ? [{ slug, name: project.name }] : [];
      }),
    },
  ];
});

const footerLinks = [
  { label: site.email, href: `mailto:${site.email}` },
  { label: "LinkedIn", href: site.linkedin },
  { label: "GitHub", href: site.github },
  { label: "Facebook", href: site.facebook },
];

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <Hero apps={apps} />

      <section id="work" aria-labelledby="work-title" className="band">
        <div className="page">
          <h2 id="work-title" className="headline">
            <span>real projects.</span> <span className="lit">open any of them.</span>
          </h2>
          <Archive projects={archive} />
        </div>
      </section>

      <section aria-labelledby="demo-title" className="band band-light">
        <div className="page">
          <h2 id="demo-title" className="headline">
            <span>don&rsquo;t take my word for it.</span> <span className="lit">run it.</span>
          </h2>
          <p className="mt-6 max-w-[54ch] text-lg text-[#474d56]">
            Two small pieces of logic from my projects, working right here in the page. Move things around and see if you
            can break them.
          </p>
          <div className="mt-12 grid gap-6 xl:grid-cols-2">
            <PayDemo />
            <SolverDemo />
          </div>
        </div>
      </section>

      <section aria-labelledby="services-title" className="band">
        <div className="page">
          <h2 id="services-title" className="headline">
            <span>you talk to one person.</span> <span className="lit">you get the whole stack.</span>
          </h2>
          <Services panels={panels} />
        </div>
      </section>

      <section aria-labelledby="process-title" className="band band-light">
        <div className="page process">
          <h2 id="process-title" className="headline">
            <span>from first message</span> <span className="lit">to live.</span>
          </h2>
          <Process steps={steps} />
        </div>
      </section>

      <section aria-labelledby="hiring-title" className="band">
        <div className="page">
          <h2 id="hiring-title" className="headline">
            <span>hiring an intern?</span> <span className="lit">check the work first.</span>
          </h2>
          <p className="text-soft mt-6 max-w-[56ch] text-lg">
            I&rsquo;m a third-year BSIT student at Colegio de Montalban, TESDA CSS NC II certified, and based in{" "}
            {site.location}.
          </p>
          <dl className="evidence">
            {evidence.map((item) => (
              <div key={item.question}>
                <dt className="display text-3xl lg:text-4xl">{item.question}</dt>
                <dd>
                  <p className="text-soft max-w-[56ch] text-lg">{item.answer}</p>
                  <p className="mt-2 flex flex-wrap gap-x-6">
                    {item.links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="decoration-accent inline-flex min-h-11 items-center font-medium underline underline-offset-4 hover:decoration-2"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </p>
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/contact?for=internship" className="button button-solid button-lg">
              Talk about an internship
            </Link>
            <Link href="/about" className="button button-lg">
              See what I use
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="start-title" className="closing">
        <LightWord word="BUILD" />
        <div className="page closing-copy">
          <h2 id="start-title" className="headline">
            <span>got something that</span> <span className="lit">should run itself?</span>
          </h2>
          <p className="text-soft mt-6 max-w-[50ch] text-lg">
            Tell me what your team still does by hand. I&rsquo;ll reply with questions and a first idea of the scope.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact?for=project" className="button button-solid button-lg">
              Start a project
            </Link>
            <CopyEmail email={site.email} />
          </div>
        </div>
        <footer className="page border-line text-soft flex flex-wrap items-center gap-x-7 border-t pt-3 pb-5">
          <span className="text-paper mr-auto inline-flex min-h-11 items-center">{site.fullName}</span>
          {footerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-paper decoration-edge inline-flex min-h-11 items-center underline underline-offset-4 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <MotionToggle />
        </footer>
      </section>
    </>
  );
}
