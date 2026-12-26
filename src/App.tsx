import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { portfolio as data, type Link, type Project } from './data/portfolio'

const icons = {
  terminal: 'm5 7 5 5-5 5m8 0h6',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  moon: 'M20.8 14.1A9 9 0 0 1 9.9 3.2 9 9 0 1 0 20.8 14.1Z',
  menu: 'M4 6h16M4 12h16M4 18h16',
  close: 'm6 6 12 12M18 6 6 18',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  diagonal: 'M6 18 18 6M8 6h10v10',
  down: 'M12 4v15m-6-6 6 6 6-6',
  up: 'M12 20V5m-6 6 6-6 6 6',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  school: 'm2 9 10-5 10 5-10 5-10-5Zm4 2v5c3 3 9 3 12 0v-5m4-2v7',
  award: 'M17 9a5 5 0 1 1-10 0 5 5 0 0 1 10 0Zm-9 4-2 8 6-3 6 3-2-8',
  code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18',
}

function Icon({ name, size = 18 }: { name: keyof typeof icons; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={icons[name]} /></svg>
}

const wrap = 'mx-auto w-full max-w-[1280px] px-5 sm:px-10 lg:px-12'
const button = 'inline-flex min-h-11 items-center justify-center gap-2.5 rounded-md px-4 text-sm font-semibold transition-colors'
const primary = `${button} bg-accent text-on-accent hover:bg-accent-hover`
const secondary = `${button} border border-line bg-panel text-ink hover:border-accent hover:text-accent`
const textLink = 'inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-accent'
const eyebrow = 'font-mono text-sm font-medium tracking-[0.12em] text-accent'

function Links({ links }: { links: Link[] }) {
  if (!links.some(({ url }) => url)) return null
  return <div className="mt-3 flex flex-wrap gap-x-5">{links.map(({ label, url }) => url && <a className={textLink} key={label} href={url}>{label}<Icon name="diagonal" size={15} /></a>)}</div>
}

function Header({ light, toggle }: { light: boolean; toggle: () => void }) {
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const firstLink = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    if (open) firstLink.current?.focus()
  }, [open])
  const navLinks = data.navigation.filter(({ url }) => url)
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-base" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        menuButton.current?.focus()
      }
    }}>
      <div className={`${wrap} flex h-[72px] items-center justify-between gap-3`}>
        <a href="#top" className="flex min-h-11 items-center gap-3 font-mono text-base font-semibold tracking-tight" onClick={() => setOpen(false)}>
          <span className="grid size-9 place-items-center rounded-md border border-accent/30 bg-accent/10 text-accent"><Icon name="terminal" size={20} /></span>
          <span>{data.identity.wordmark}<span className="text-accent">_</span></span>
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex lg:gap-8">
          {navLinks.map(({ label, url }) => <a key={label} className={textLink} href={url}>{label}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          {data.identity.resume && <a href={data.identity.resume} className={`${secondary} hidden md:inline-flex`}>Résumé<Icon name="diagonal" size={15} /></a>}
          <button type="button" className={`${secondary} w-11 px-0`} aria-label="Light theme" aria-pressed={light} onClick={toggle}><Icon name={light ? 'moon' : 'sun'} /></button>
          <button type="button" ref={menuButton} className={`${secondary} w-11 px-0 md:hidden`} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /></button>
        </div>
      </div>
      <nav id="mobile-nav" aria-label="Mobile navigation" hidden={!open} className="border-t border-line md:hidden">
        <div className={`${wrap} flex flex-col py-3`}>
          {navLinks.map(({ label, url }, index) => <a key={label} ref={index === 0 ? firstLink : undefined} className={textLink} href={url} onClick={() => { setOpen(false); if (url?.startsWith('#')) document.getElementById(url.slice(1))?.focus({ preventScroll: true }) }}>{label}</a>)}
          {data.identity.resume && <a href={data.identity.resume} className={textLink} onClick={() => setOpen(false)}>Résumé<Icon name="diagonal" size={15} /></a>}
        </div>
      </nav>
    </header>
  )
}

function Terminal() {
  const { name, role, focus } = data.identity
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-panel shadow-[0_24px_70px_-34px_#0009]">
      <div className="relative flex h-12 items-center border-b border-line bg-raised px-4">
        <div aria-hidden="true" className="flex gap-1.5"><span className="size-2.5 rounded-full bg-accent" /><span className="size-2.5 rounded-full bg-line-strong" /><span className="size-2.5 rounded-full bg-line-strong" /></div>
        <span className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-sm text-muted">portfolio.sh</span>
        <span className="ml-auto text-muted"><Icon name="terminal" size={16} /></span>
      </div>
      <div className="min-h-[272px] space-y-5 px-4 py-6 font-mono text-sm leading-7 sm:px-6 lg:min-h-[286px] lg:px-7">
        <div className="motion-safe:animate-[terminal-in_.25s_ease-out_both]">
          <p><span className="mr-2 text-accent">~/portfolio $</span> whoami</p>
          <p className="text-muted">{name}</p>
        </div>
        <div className="motion-safe:animate-[terminal-in_.3s_.18s_ease-out_both]">
          <p><span className="mr-2 text-accent">~/portfolio $</span> cat profile.json</p>
          <p className="text-muted">{'{'}</p>
          <p className="break-words pl-4"><span className="text-muted">"role": </span><span className="text-accent">"{role}"</span>,</p>
          <p className="break-words pl-4"><span className="text-muted">"focus": </span><span className="text-accent">"{focus}"</span></p>
          <p className="text-muted">{'}'}</p>
        </div>
        <p aria-hidden="true" className="flex items-center gap-2 text-accent motion-safe:animate-[terminal-in_.3s_.35s_ease-out_both]">~/portfolio $ <span className="inline-block h-4 w-2 bg-accent motion-safe:animate-[cursor_1s_steps(1)_3]" /></p>
      </div>
    </div>
  )
}

function Section({ id, number, children, tint = false }: { id: keyof typeof data.sections; number: string; children: ReactNode; tint?: boolean }) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={`${id}-title`} className={`scroll-mt-[72px] border-b border-line ${tint ? 'bg-panel' : ''}`}>
      <div className={`${wrap} py-14 lg:py-[72px]`}>
        <div className="mb-7 flex items-center gap-3.5 sm:gap-5">
          <span className={`${eyebrow} self-start pt-2.5`}>{number} /</span>
          <h2 id={`${id}-title`} className="text-[clamp(1.9rem,5vw,2.75rem)] leading-tight font-bold tracking-[-0.045em]">{data.sections[id]}</h2>
          <span aria-hidden="true" className="ml-1 h-px min-w-4 flex-1 bg-line" />
        </div>
        {children}
      </div>
    </section>
  )
}

function ProjectArtwork({ kind }: { kind: Project['artwork'] }) {
  const gridId = useId()
  return (
    <svg aria-hidden="true" viewBox="0 0 540 220" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <pattern id={gridId} width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0v24" fill="none" stroke="#273126" strokeWidth="1" /></pattern>
      </defs>
      <path fill="#101511" d="M0 0h540v220H0z" />
      <path fill={`url(#${gridId})`} d="M0 0h540v220H0z" />
      <g fill="#141a15" stroke="#384638"><rect x="72" y="27" width="396" height="166" rx="8" /><path d="M72 57h396" /></g>
      <g fill="#a9fa78"><circle cx="88" cy="42" r="3" /><path d="M102 41h44v2h-44z" /></g>
      {kind === 'observability' ? <>
        <g stroke="#344034" fill="none"><rect x="89" y="71" width="233" height="106" rx="4" /><path d="M102 98h204m-204 23h204m-204 23h204m-204 23h204" /><rect x="334" y="71" width="116" height="48" rx="4" /><rect x="334" y="129" width="116" height="48" rx="4" /></g>
        <path d="m102 149 23-9 20 6 22-24 22 5 23-23 20 16 25-20 22 6 26-19v79H102Z" fill="#a9fa78" fillOpacity=".09" />
        <path d="m102 149 23-9 20 6 22-24 22 5 23-23 20 16 25-20 22 6 26-19" stroke="#a9fa78" fill="none" strokeWidth="2" />
        <g fill="#a9fa78"><rect x="346" y="96" width="65" height="4" rx="2" /><rect x="346" y="154" width="46" height="4" rx="2" /></g>
        <g fill="#526650"><rect x="346" y="84" width="32" height="4" rx="2" /><rect x="346" y="142" width="32" height="4" rx="2" /></g>
      </> : <>
        <path d="M182 125h49m77 0h23q12 0 12-12V99q0-12 12-12h12m-59 38h23q12 0 12 12v13q0 12 12 12h12" fill="none" stroke="#a9fa78" strokeWidth="1.5" />
        <g fill="#202b21" stroke="#607658"><rect x="104" y="107" width="78" height="36" rx="5" /><rect x="231" y="107" width="77" height="36" rx="5" /><rect x="367" y="70" width="73" height="34" rx="5" /><rect x="367" y="145" width="73" height="34" rx="5" /></g>
        <path d="m115 121 4 4-4 4m126-4h9m-4.5-4.5v9m133-42 3 3 6-6m-9 78 3 3 6-6" fill="none" stroke="#a9fa78" strokeWidth="2" />
        <path d="M128 125h40m90 0h36m101-38h31m-31 75h31" stroke="#789373" strokeWidth="3" />
      </>}
    </svg>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false)
  return (
    <article className="min-w-0 overflow-hidden rounded-xl border border-line bg-panel">
      <div className="relative h-[185px] border-b border-line sm:h-[220px]">
        {project.image && !failed ? <img src={project.image.src} alt={project.image.alt} onError={() => setFailed(true)} loading="lazy" className="h-full w-full object-cover" /> : <>
          <ProjectArtwork kind={project.artwork} />
          <span className="absolute bottom-3 left-3 rounded border border-line-strong bg-panel px-2 py-1 font-mono text-xs text-ink">{failed ? 'Image unavailable · Example preview' : 'Example preview'}</span>
        </>}
      </div>
      <div className="space-y-4 p-5 sm:p-6">
        <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
        <p className="leading-relaxed text-muted">{project.problem}</p>
        <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted marker:text-accent">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
        <Tags items={project.stack} />
        <Links links={project.links} />
      </div>
    </article>
  )
}

function Tags({ items }: { items: string[] }) {
  return <ul className="flex flex-wrap gap-2">{items.map((item) => <li key={item} className="rounded border border-line bg-raised px-2.5 py-1 font-mono text-sm text-muted">{item}</li>)}</ul>
}

export default function App() {
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === 'light')
  const { identity } = data
  useEffect(() => {
    document.documentElement.dataset.theme = light ? 'light' : 'dark'
    try { localStorage.setItem('portfolio-theme', light ? 'light' : 'dark') } catch { /* Theme remains available for this page. */ }
  }, [light])
  useEffect(() => {
    document.title = data.metadata.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', data.metadata.description)
  }, [])
  return (
    <>
      <a href="#main" className={`${primary} fixed top-3 left-3 z-30 -translate-y-[150%] focus:translate-y-0`}>Skip to content</a>
      <Header light={light} toggle={() => setLight(!light)} />
      <main id="main" tabIndex={-1} className="scroll-mt-[72px]">
        <section id="top" aria-labelledby="hero-title" className="scroll-mt-[72px] border-b border-line bg-[linear-gradient(to_right,var(--grid)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid)_1px,transparent_1px)] bg-size-[48px_48px]">
          <div className={`${wrap} pt-14 pb-6 md:pt-20 lg:pt-[104px]`}>
            <div className="grid items-center gap-9 md:grid-cols-[1.04fr_1fr] lg:gap-[68px]">
              <div className="min-w-0">
                <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-accent/30 bg-panel px-3 py-1.5 font-mono text-sm text-accent"><span className="size-2 rounded-full bg-accent" />{identity.availability}</div>
                {identity.eyebrow && <p className="mb-3 font-mono text-sm font-medium tracking-[0.12em] text-muted">{identity.eyebrow}</p>}
                <h1 id="hero-title" className="break-words text-[clamp(2.95rem,6.2vw,5.5rem)] leading-[0.98] font-bold tracking-[-0.075em]">{identity.name}</h1>
                <p className="mt-3 text-[clamp(1.65rem,3.3vw,3.15rem)] leading-tight font-semibold tracking-[-0.055em] text-accent">{identity.role}<span aria-hidden="true">.</span></p>
                <p className="mt-5 max-w-[435px] text-base leading-[1.75] text-muted lg:text-[17px]">{identity.intro}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href="#projects" className={primary}>View projects<Icon name="arrow" /></a>
                  <a href="#contact" className={secondary}><Icon name="mail" />Contact me</a>
                </div>
                <Links links={identity.socials} />
              </div>
              <Terminal />
            </div>
            <div className="mt-8 flex justify-between border-t border-line pt-2 lg:mt-[72px]">
              <a href="#about" className={`${textLink} font-mono`}><Icon name="down" size={16} />Scroll to explore</a>
              <span className="hidden self-center font-mono text-sm text-muted sm:inline">INDEX / 01—06</span>
            </div>
          </div>
        </section>
        <Section id="about" number="01">
          <div className="grid gap-6 md:grid-cols-[1.04fr_1fr] lg:gap-[68px]">
            <p className="max-w-lg text-base leading-[1.8] text-muted lg:text-lg">{data.about.description}</p>
            <div className="rounded-xl border border-line bg-panel p-5">
              <h3 className={`${eyebrow} mb-4 flex items-center gap-2 uppercase`}><Icon name="school" size={19} /> Education</h3>
              {data.about.education.map(({ program, school, period }) => <div key={`${program}-${school}`} className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-t border-line py-3 last:pb-0">
                <div><p className="font-semibold">{program}</p><p className="mt-1 text-sm text-muted">{school}</p></div>
                <p className="font-mono text-sm text-muted">{period}</p>
              </div>)}
            </div>
          </div>
        </Section>
        <Section id="projects" number="02">
          {data.projects.length ? (
            <div className="grid gap-5 md:grid-cols-2">{data.projects.map((project) => <ProjectCard key={project.title} project={project} />)}</div>
          ) : (
            <div className="rounded-xl border border-line bg-panel p-6">
              <p className="text-muted">Explore my code and repositories on GitHub.</p>
              {identity.socials.find(({ label }) => label === 'GitHub')?.url && (
                <a className={textLink} href={identity.socials.find(({ label }) => label === 'GitHub')?.url}>Visit GitHub<Icon name="diagonal" size={15} /></a>
              )}
            </div>
          )}
        </Section>
        <Section id="experience" number="03" tint>
          <ol className="ml-1 border-l border-line-strong pl-6 sm:pl-8">
            {data.experience.map(({ role, organization, period, description }) => <li key={`${role}-${period}`} className="relative pb-7 last:pb-0">
              <span aria-hidden="true" className="absolute top-2 -left-[29px] size-[9px] rounded-full bg-accent sm:-left-[37px]" />
              <div className="flex flex-wrap justify-between gap-2"><h3 className="text-xl font-semibold">{role}</h3><p className="font-mono text-sm text-muted">{period}</p></div>
              <p className="mt-1 text-sm font-medium text-accent">{organization}</p>
              <p className="mt-2 max-w-2xl leading-relaxed text-muted">{description}</p>
            </li>)}
          </ol>
        </Section>
        <Section id="skills" number="04">
          {data.skillsNote && <p className="mb-5 text-sm text-muted">{data.skillsNote}</p>}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.skills.map(({ category, items }) => <div key={category} className="rounded-lg border border-line bg-panel p-5"><h3 className="mb-4 flex items-center gap-2 font-semibold"><span className="text-accent"><Icon name="code" size={16} /></span>{category}</h3><Tags items={items} /></div>)}
          </div>
        </Section>
        <Section id="achievements" number="05">
          <ul className="grid gap-4 md:grid-cols-2">{data.achievements.map(({ title, issuer, url }) => <li key={title} className="flex flex-wrap items-start justify-between gap-3 rounded-lg border border-line bg-panel p-5">
            <div className="flex gap-3"><span className="mt-1 text-accent"><Icon name="award" /></span><div><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm text-muted">{issuer}</p></div></div>
            {url && <a href={url} className={textLink} aria-label={`View credential: ${title}`}>View credential<Icon name="diagonal" size={15} /></a>}
          </li>)}</ul>
        </Section>
        <Section id="contact" number="06" tint>
          <p className="max-w-xl leading-relaxed text-muted">{data.contact.description}</p>
          {identity.email && <div className="mt-6 space-y-3">
            <a href={`mailto:${identity.email}`} className={`${primary} max-w-full [overflow-wrap:anywhere]`}><Icon name="mail" />{identity.email}<Icon name="diagonal" size={16} /></a>
            {data.contact.emailNote && <p className="text-sm text-muted">{data.contact.emailNote}</p>}
          </div>}
          <Links links={identity.socials} />
        </Section>
      </main>
      <footer className={`${wrap} flex flex-wrap items-center justify-between gap-x-5 py-4`}>
        <p className="font-mono text-sm text-muted">{data.footer}</p>
        <a href="#top" className={textLink}>Back to top<Icon name="up" size={16} /></a>
      </footer>
    </>
  )
}
