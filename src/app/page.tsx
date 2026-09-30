import Image, { type ImageProps } from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { Container } from '@/components/Container'
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
} from '@/components/SocialIcons'
import logoAirbnb from '@/images/logos/airbnb.svg'
import logoFacebook from '@/images/logos/facebook.svg'
import logoPlanetaria from '@/images/logos/planetaria.svg'
import logoStarbucks from '@/images/logos/starbucks.svg'
import p1000002148 from '@/images/photos/1000002148.jpg'
import p1000008066 from '@/images/photos/1000008066.jpg'
import p1000010811 from '@/images/photos/1000010811.jpg'
import p1000012202 from '@/images/photos/1000012202.jpg'
import p1000014492 from '@/images/photos/1000014492.jpg'
import p1000014495 from '@/images/photos/1000014495.jpg'
import p1000017644 from '@/images/photos/1000017644.jpg'
import p1000018039 from '@/images/photos/1000018039.jpg'
import { type ArticleWithSlug, getAllArticles } from '@/lib/articles'
import { formatDate } from '@/lib/formatDate'

function MailIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M2.75 7.75a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5.75a3 3 0 0 1-3-3v-8.5Z"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <path
        d="m4 6 6.024 5.479a2.915 2.915 0 0 0 3.952 0L20 6"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
    </svg>
  )
}

function BriefcaseIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M2.75 9.75a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5.75a3 3 0 0 1-3-3v-8.5Z"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <path
        d="M3 14.25h6.249c.484 0 .952-.002 1.316.319l.777.682a.996.996 0 0 0 1.316 0l.777-.682c.364-.32.832-.319 1.316-.319H21M8.75 6.5V4.75a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2V6.5"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
    </svg>
  )
}

function ArrowDownIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4.75 8.75 8 12.25m0 0 3.25-3.5M8 12.25v-8.5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Article({ article }: { article: ArticleWithSlug }) {
  return (
    <Card as="article">
      <Card.Title href={`/articles/${article.slug}`}>
        {article.title}
      </Card.Title>
      <Card.Eyebrow as="time" dateTime={article.date} decorate>
        {formatDate(article.date)}
      </Card.Eyebrow>
      <Card.Description>{article.description}</Card.Description>
      <Card.Cta>Read article</Card.Cta>
    </Card>
  )
}

function SocialLink({
  icon: Icon,
  ...props
}: React.ComponentPropsWithoutRef<typeof Link> & {
  icon: React.ComponentType<{ className?: string }>
}) {
  return (
    <Link className="group -m-1 p-1" {...props}>
      <Icon className="h-6 w-6 fill-zinc-500 transition group-hover:fill-zinc-600 dark:fill-zinc-400 dark:group-hover:fill-zinc-300" />
    </Link>
  )
}

function Newsletter() {
  return (
    <form
      action="/thank-you"
      className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40"
    >
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <MailIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">Stay up to date</span>
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Get notified when I publish something new, and unsubscribe at any time.
      </p>
      <div className="mt-6 flex items-center">
        <span className="flex min-w-0 flex-auto p-px">
          <input
            type="email"
            placeholder="Email address"
            aria-label="Email address"
            required
            className="w-full appearance-none rounded-[calc(var(--radius-md)-1px)] bg-white px-3 py-[calc(--spacing(2)-1px)] shadow-md shadow-zinc-800/5 outline outline-zinc-900/10 placeholder:text-zinc-400 focus:ring-4 focus:ring-[#5C2B84]/10 focus:outline-[#5C2B84] sm:text-sm dark:bg-zinc-700/15 dark:text-zinc-200 dark:outline-zinc-700 dark:placeholder:text-zinc-500 dark:focus:ring-[#5C2B84]/85 dark:focus:outline-[#5C2B84]/85"
          />
        </span>
        <Button type="submit" className="ml-4 flex-none">
          Join
        </Button>
      </div>
    </form>
  )
}

interface Role {
  company: string
  title: string
  logo: ImageProps['src']
  start: string | { label: string; dateTime: string }
  end: string | { label: string; dateTime: string }
}

function Role({ role }: { role: Role }) {
  let startLabel =
    typeof role.start === 'string' ? role.start : role.start.label
  let startDate =
    typeof role.start === 'string' ? role.start : role.start.dateTime

  let endLabel = typeof role.end === 'string' ? role.end : role.end.label
  let endDate = typeof role.end === 'string' ? role.end : role.end.dateTime

  return (
    <li className="flex gap-4">
      <div className="relative mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-full shadow-md ring-1 shadow-zinc-800/5 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
        <Image src={role.logo} alt="" className="h-7 w-7" unoptimized />
      </div>
      <dl className="flex flex-auto flex-wrap gap-x-2">
        <dt className="sr-only">Company</dt>
        <dd className="w-full flex-none text-sm font-medium text-zinc-900 dark:text-zinc-100">
          {role.company}
        </dd>
        <dt className="sr-only">Role</dt>
        <dd className="text-xs text-zinc-500 dark:text-zinc-400">
          {role.title}
        </dd>
        <dt className="sr-only">Date</dt>
        <dd
          className="ml-auto text-xs text-zinc-400 dark:text-zinc-500"
          aria-label={`${startLabel} until ${endLabel}`}
        >
          <time dateTime={startDate}>{startLabel}</time>{' '}
          <span aria-hidden="true">—</span>{' '}
          <time dateTime={endDate}>{endLabel}</time>
        </dd>
      </dl>
    </li>
  )
}

function Resume() {
  let resume: Array<Role> = [
    {
      company: 'Planetaria',
      title: 'CEO',
      logo: logoPlanetaria,
      start: '2019',
      end: {
        label: 'Present',
        dateTime: new Date().getFullYear().toString(),
      },
    },
    {
      company: 'Airbnb',
      title: 'Product Designer',
      logo: logoAirbnb,
      start: '2014',
      end: '2019',
    },
    {
      company: 'Facebook',
      title: 'iOS Software Engineer',
      logo: logoFacebook,
      start: '2011',
      end: '2014',
    },
    {
      company: 'Starbucks',
      title: 'Shift Supervisor',
      logo: logoStarbucks,
      start: '2008',
      end: '2011',
    },
  ]

  return (
    <div className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40">
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <BriefcaseIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">Work</span>
      </h2>
      <ol className="mt-6 space-y-4">
        {resume.map((role, roleIndex) => (
          <Role key={roleIndex} role={role} />
        ))}
      </ol>
      <Button href="#" variant="secondary" className="group mt-6 w-full">
        Download CV
        <ArrowDownIcon className="h-4 w-4 stroke-zinc-400 transition group-active:stroke-zinc-600 dark:group-hover:stroke-zinc-50 dark:group-active:stroke-zinc-50" />
      </Button>
    </div>
  )
}

interface MemorialService {
  title: string
  dateTime: string
  dateLabel: string
  location: string
  notes?: string
}

function MemorialServiceItem({ service }: { service: MemorialService }) {
  return (
    <li className="flex flex-col gap-1 border-b border-zinc-100 pb-4 last:border-0 last:pb-0 dark:border-zinc-700/40">
      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
        {service.title}
      </p>
      <p className="text-xs text-zinc-500 dark:text-zinc-400">
        <time dateTime={service.dateTime}>{service.dateLabel}</time>
      </p>
      <p className="text-xs text-zinc-500 dark:text-zinc-400">
        {service.location}
      </p>
      {service.notes ? (
        <p className="text-xs text-zinc-400 dark:text-zinc-500">{service.notes}</p>
      ) : null}
    </li>
  )
}

function MemorialServices() {
  const services: Array<MemorialService> = [
    {
      title: 'Church Services',
      dateTime: '2026-03-06T10:00',
      dateLabel: 'March 6, 2026 · 10:00 AM',
      location: 'St. Thomas More, 8501 Calumet Ave, Munster, IN 46321',
      notes: 'Visitation will be held from 9:15 AM until the start of the service at 10:00 AM. Lunch to follow at the Community Park Social Center.',
    },
    {
      title: 'Memorial Luncheon',
      dateTime: '2026-03-06T11:30',
      dateLabel: 'March 6, 2026 · 11:30 AM',
      location: 'Community Park Social Center, 8751 Lions Club Dr, Munster, IN 46321',
    },
  ]

  return (
    <div className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40">
      <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        Memorial Services
      </h2>
      <ol className="mt-6 space-y-4">
        {services.map((service) => (
          <MemorialServiceItem
            key={`${service.title}-${service.dateTime}`}
            service={service}
          />
        ))}
      </ol>
      <Button href="/memorial-services" variant="secondary" className="mt-6 w-full">
        Full Service Details
      </Button>
    </div>
  )
}


function Photos2() {
  const images = [
    p1000002148,
    p1000008066,
    p1000010811,
    p1000012202,
    p1000014492,
    p1000014495,
    p1000017644,
    p1000018039,
  ]

  return (
    <div className="mt-16 sm:mt-20">
      <div className="mx-auto grid max-w-5xl grid-cols-4 gap-4 px-4 sm:gap-6">
        {images.map((image, imageIndex) => (
          <div
            key={`${image.src}-${imageIndex}`}
            className="relative aspect-9/10 overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800"
          >
            <Image
              src={image}
              alt=""
              sizes="(min-width: 640px) 12rem, 20vw"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default async function Home() {
  let articles = (await getAllArticles()).slice(0, 4)

  return (
    <>
      <Container className="mt-9">
        <div className="max-w-2xl">
          <h3 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
            <i>Hello! I am Diego Casas, youngest son of Manuel “Ezo” Casas. </i>
          </h3>
          <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
            As a supporter/contributor/friend, you must wonder what I am up to and what your money is going towards. I am here to answer those questions! Currently, I am attending Ball State University in Muncie, Indiana pursuing a bachelors in General and Vocal Music Education and have just begun my fifth semester (junior year) within this program. Some of the classes I am taking are choral methods and choral conducting. These classes advance my knowledge on how to plan choir rehearsals, run a choir program, conduct, and educate choir students at the highest level. Other classes include atonal music theory, music history, and piano which enhance my general music knowledge to allow me to be the best possible musician I can be. I am also currently a member of the BSU Chamber Choir, an advanced level choral ensemble with some of the best singers in our program. Alongside this, I am taking private voice lessons with Prof. Yoko Shimizaki-Kilburn.
          </p>
          <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
            Outside of my credited courses, I also do many outside activities. Right now, I am the music director of Note to Self A cappella (NTS) and the Secretary of BSU’s American Choral Directors Association (ACDA). NTS is a Tenor/Bass A capella group that sings a wide variety of music but mostly centers on R&B and pop. I lead all of our rehearsals, teach all of our music, and even arrange. This group focuses on creating a positive and safe space for singers of different backgrounds and skill levels to make music and simply have fun. ACDA is a student organization that focuses on the professional development of future choral directors and providing useful and new information to educators and singers who are eager to learn new things. Within this organization, I help plan these events as well as keep track of membership and communicate information to all members.
          </p>
          <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
            My goals with all of these classes and activities is to become the best musician and teacher I can possibly be. Since a young age, I have always loved and cared for music and musical activities, but after joining choir, the trajectory of my life was set. After the completion of my undergraduate degree, I want to teach at the high school level. However, I have set my sights on eventually receiving a Masters in Choral Conducting and a doctorate so that I can one day become the choral director of the collegiate level.
          </p>
          <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
            Thank you all for your kind generosity and I will continue to work hard to make my father proud!
          </p>
          <dl className="mt-6 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
            <div className="flex gap-2">
              <dt className="font-medium text-zinc-800 dark:text-zinc-100">Me:</dt>
              <dd>@diego.mf.casas25</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-medium text-zinc-800 dark:text-zinc-100">BSU School of Music:</dt>
              <dd>@ballstatemusic</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-medium text-zinc-800 dark:text-zinc-100">BSU Choirs:</dt>
              <dd>@ballstatechoirs</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-medium text-zinc-800 dark:text-zinc-100">Association of Collegiate A Capella:</dt>
              <dd>@bsuaca</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-medium text-zinc-800 dark:text-zinc-100">Note to Self:</dt>
              <dd>@bsunotetoself</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-medium text-zinc-800 dark:text-zinc-100">ACDA:</dt>
              <dd>@bsuacda</dd>
            </div>
          </dl>
        </div>
      </Container>
      <Photos2 />
    </>
  )
}
