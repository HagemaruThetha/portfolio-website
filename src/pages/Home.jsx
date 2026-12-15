import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Cloud,
  FolderGit2,
  GraduationCap,
  Layers,
  Mail,
  Server,
  ShieldCheck,
  Wrench,
} from 'lucide-react'
import photo1200 from '../assets/zharif-aws-1200.webp'
import photo640 from '../assets/zharif-aws-640.webp'
import OffTheClock from '../components/OffTheClock.jsx'
import DeedsShowcase from '../components/fx/DeedsShowcase.jsx'
import Faq from '../components/fx/Faq.jsx'
import ScrollFillText from '../components/fx/ScrollFillText.jsx'
import WhySection from '../components/fx/WhySection.jsx'
import OrgLogo from '../components/OrgLogo.jsx'
import StackBoard from '../components/StackBoard.jsx'
import { SectionTitle } from '../components/ui.jsx'
import { experience, stackLayers, focusAreas, languages, profile, stats } from '../data/cv.js'

// Cloud and servers on the top row, security and network on the bottom
const boardRows = [
  [...stackLayers[0].items, ...stackLayers[1].items],
  [...stackLayers[2].items, ...stackLayers[3].items],
]
const toolCount = stackLayers.reduce((n, l) => n + l.items.length, 0)

const statIcons = [Briefcase, FolderGit2, BadgeCheck, GraduationCap]
const focusIcons = [Cloud, Server, ShieldCheck]
import { usePageTitle } from '../lib/site.js'

// The portrait leans toward the pointer, like a painting catching the light
function tilt(e) {
  if (e.pointerType !== 'mouse') return
  const r = e.currentTarget.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width - 0.5
  const y = (e.clientY - r.top) / r.height - 0.5
  e.currentTarget.style.setProperty('--tilt-x', `${(-y * 8).toFixed(2)}deg`)
  e.currentTarget.style.setProperty('--tilt-y', `${(x * 10).toFixed(2)}deg`)
}

function untilt(e) {
  e.currentTarget.style.setProperty('--tilt-x', '0deg')
  e.currentTarget.style.setProperty('--tilt-y', '0deg')
}

export default function Home() {
  usePageTitle()
  return (
    <>
      <section className="hero">
        <div className="hero__ribbon" aria-hidden="true">
          <span className="ribbon ribbon--glow" />
          <span className="ribbon ribbon--main" />
          <span className="ribbon ribbon--rim" />
        </div>
        <div className="container hero__inner">
          <div className="hero__text">
            <p className="hero__kicker mono">Cloud engineer · AWS · Linux · Networking</p>
            <h1>
              {profile.firstNames} <span className="hero__surname">{profile.surname}</span>
            </h1>
            <p className="hero__role">
              <span className="status-dot" aria-hidden="true" />
              {profile.role} · {experience[0].company}
            </p>
            <div className="hero__bio">
              {profile.bio.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <dl className="hero__facts">
              <div>
                <dt>Now</dt>
                <dd>{experience[0].role}, {experience[0].company}</dd>
              </div>
              <div>
                <dt>Studied</dt>
                <dd>Computer Networks, UiTM</dd>
              </div>
              <div>
                <dt>Speaks</dt>
                <dd>{languages.map((l) => (l.level === 'Beginner' ? `basic ${l.name}` : l.name)).join(', ')}</dd>
              </div>
            </dl>
            <div className="hero__actions">
              <a className="btn btn--primary" href={`mailto:${profile.email}`}>
                <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
                Email me
              </a>
              <Link className="btn btn--secondary" to="/about">
                About me
              </Link>
            </div>
          </div>
          <figure className="hero__photo" onPointerMove={tilt} onPointerLeave={untilt}>
            <img
              src={photo640}
              srcSet={`${photo640} 640w, ${photo1200} 1200w`}
              sizes="(max-width: 1024px) 100vw, 480px"
              width="1200"
              height="1500"
              fetchPriority="high"
              alt="Zharif smiling with a thumbs up in front of an AWS logo on a wooden wall"
            />
            <figcaption className="spec">
              <div className="spec__head">
                <span className="spec__glyph" aria-hidden="true">▼</span>
                <span>
                  <strong>Zharif Zhafran</strong>
                  <em>Cloud engineer</em>
                </span>
              </div>
              <dl className="spec__grid">
                <div>
                  <dt>Role</dt>
                  <dd>Junior</dd>
                </div>
                <div>
                  <dt>Cloud</dt>
                  <dd>AWS</dd>
                </div>
                <div>
                  <dt>OS</dt>
                  <dd>Linux</dd>
                </div>
                <div>
                  <dt>Cisco</dt>
                  <dd>2 courses</dd>
                </div>
              </dl>
              <p className="spec__foot">851B24 · D6332B · 4F9BFF · F1C278 · 2026</p>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="band band--red" aria-label="At a glance">
        <div className="container">
          <dl className="stats">
            {stats.map((s, i) => {
              const Icon = statIcons[i]
              return (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                  <Icon className="stats__icon" size={20} strokeWidth={1.5} aria-hidden="true" />
                </div>
              )
            })}
          </dl>
        </div>
      </section>

      <section className="band statement">
        <div className="container">
          <p className="statement__kicker" data-reveal>
            About me
          </p>
          <ScrollFillText text={profile.summary[0]} className="statement__text" />
        </div>
      </section>

      <section className="band">
        <div className="container">
          <SectionTitle title="My stack" icon={Layers} />
          <StackBoard rows={boardRows} />
          <div className="board__footer">
            <p className="muted-line">
              {toolCount} tools across {stackLayers.length} layers, from AWS down to the server rack
            </p>
            <Link className="btn btn--secondary" to="/skills">
              See the full stack
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="container">
          <SectionTitle title="Recent roles" icon={Briefcase} link={{ to: '/career', label: 'Full career' }} />
          <ol className="role-list">
            {experience.slice(0, 3).map((job) => (
              <li key={job.role + job.company}>
                <Link to="/career" className="role-link">
                  <span className={`mono role-link__period${job.current ? ' is-current' : ''}`}>
                    {job.current && <span className="status-dot" aria-hidden="true" />}
                    {job.period}
                  </span>
                  <span className="role-link__main">
                    <OrgLogo slug={job.logo.slug} monogram={job.logo.monogram} wide={job.logo.wide} name={job.company} />
                    <span className="role-link__text">
                      <span className="role-link__title">{job.role}</span>
                      <span className="muted-line">{job.company}</span>
                    </span>
                  </span>
                  <span className="mono role-link__kind">{job.kind}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band">
        <div className="container">
          <SectionTitle title="Selected projects" icon={FolderGit2} />
          <DeedsShowcase />
        </div>
      </section>

      <OffTheClock link={{ to: '/about', label: 'More about me' }} />

      <section className="band">
        <div className="container">
          <SectionTitle title="What I work on" icon={Wrench} link={{ to: '/skills', label: 'All skills' }} />
          <div className="focus-grid">
            {focusAreas.map((f, i) => {
              const Icon = focusIcons[i]
              return (
              <article key={f.title} className="focus card" data-spotlight>
                <span className="focus__numeral" aria-hidden="true">
                  {['I', 'II', 'III'][i]}
                </span>
                <span className="focus__head">
                  <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
              )
            })}
          </div>
        </div>
      </section>

      <WhySection />
      <Faq />
    </>
  )
}
