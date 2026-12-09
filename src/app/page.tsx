import Image from 'next/image'
import Link from 'next/link'

import diegoPortrait from '@/images/photos/1000010811.jpg'
import choir from '@/images/photos/1000002148.jpg'
import concertStage from '@/images/photos/1000008066.jpg'
import churchChoir from '@/images/photos/1000012202.jpg'
import groupPhoto from '@/images/photos/1000014492.jpg'
import performance from '@/images/photos/1000014495.jpg'
import retreat from '@/images/photos/1000017644.jpg'
import ensemble from '@/images/photos/1000018039.jpg'
import familyPhoto from '@/images/photos/image-1.jpg'

const musicPhotos = [
  { image: choir, alt: 'Choir members in black concert attire' },
  { image: concertStage, alt: 'Choir across a concert hall stage' },
  { image: churchChoir, alt: 'Choir assembled at the front of a church' },
  { image: groupPhoto, alt: 'Singers posing together indoors' },
  { image: performance, alt: 'Vocal ensemble performing in an auditorium' },
  { image: retreat, alt: 'Group posing outside a cabin' },
  { image: ensemble, alt: 'Group of singers gathered in a hall' },
]

export default function Home() {
  return (
    <>
      <section className="site-wrap home-hero">
        <div className="home-hero-copy">
          <p className="site-kicker">
            <span aria-hidden="true" /> In memory of Manuel “Ezo” Casas
          </p>
          <h1 className="site-display">
            A father’s promise,
            <br />
            <em>carried forward.</em>
          </h1>
          <p className="site-lede">
            The Ezo4Diego Scholarship Fund honors Manuel Casas by helping his
            youngest son, Diego, finish college.
          </p>
          <div className="site-actions">
            <Link href="/scholarship-fund#give" className="site-button">
              Support the fund <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/in-memory-of-ezo"
              className="site-button site-button-secondary"
            >
              Remembering Ezo
            </Link>
          </div>
        </div>
        <figure className="home-photo">
          <Image
            src={familyPhoto}
            alt="Manuel Casas smiling with two children"
            sizes="(min-width: 1180px) 540px, (min-width: 800px) 46vw, 100vw"
            preload
          />
          <figcaption>
            Manuel “Ezo” Casas <span>Family photo</span>
          </figcaption>
        </figure>
      </section>

      <section className="home-mission" aria-labelledby="mission-heading">
        <div className="site-wrap home-mission-inner">
          <div>
            <p className="site-kicker">The scholarship fund</p>
            <h2 className="site-heading" id="mission-heading">
              Keeping Ezo’s promise
            </h2>
          </div>
          <div className="site-prose">
            <p>
              Manuel promised to help Diego finish college. His family, friends,
              and community came together to keep that promise. Their hope is to
              one day offer an annual scholarship for other young Latino
              students pursuing higher education.
            </p>
            <Link className="site-text-link" href="/scholarship-fund">
              About the fund <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <article
        className="site-wrap home-letter"
        aria-labelledby="letter-heading"
      >
        <figure className="letter-portrait">
          <Image
            src={diegoPortrait}
            alt="Portrait of Diego Casas"
            sizes="(min-width: 1000px) 320px, (min-width: 800px) 32vw, 280px"
          />
          <figcaption>
            <strong>Diego Casas</strong>
            <span>Ball State University · Music Education</span>
          </figcaption>
        </figure>
        <div className="site-prose">
          <h2 className="site-heading" id="letter-heading">
            A letter from Diego
          </h2>
          <p className="letter-greeting">
            Hello! I am Diego Casas, youngest son of Manuel “Ezo” Casas.
          </p>
          <p>
            As a supporter/contributor/friend, you must wonder what I am up to
            and what your money is going towards. I am here to answer those
            questions! Currently, I am attending Ball State University in
            Muncie, Indiana pursuing a bachelors in General and Vocal Music
            Education and have just begun my fifth semester (junior year) within
            this program. Some of the classes I am taking are choral methods and
            choral conducting. These classes advance my knowledge on how to plan
            choir rehearsals, run a choir program, conduct, and educate choir
            students at the highest level. Other classes include atonal music
            theory, music history, and piano which enhance my general music
            knowledge to allow me to be the best possible musician I can be. I
            am also currently a member of the BSU Chamber Choir, an advanced
            level choral ensemble with some of the best singers in our program.
            Alongside this, I am taking private voice lessons with Prof. Yoko
            Shimizaki-Kilburn.
          </p>
          <p>
            Outside of my credited courses, I also do many outside activities.
            Right now, I am the music director of Note to Self A cappella (NTS)
            and the Secretary of BSU’s American Choral Directors Association
            (ACDA). NTS is a Tenor/Bass A capella group that sings a wide
            variety of music but mostly centers on R&B and pop. I lead all of
            our rehearsals, teach all of our music, and even arrange. This group
            focuses on creating a positive and safe space for singers of
            different backgrounds and skill levels to make music and simply have
            fun. ACDA is a student organization that focuses on the professional
            development of future choral directors and providing useful and new
            information to educators and singers who are eager to learn new
            things. Within this organization, I help plan these events as well
            as keep track of membership and communicate information to all
            members.
          </p>
          <p>
            My goals with all of these classes and activities is to become the
            best musician and teacher I can possibly be. Since a young age, I
            have always loved and cared for music and musical activities, but
            after joining choir, the trajectory of my life was set. After the
            completion of my undergraduate degree, I want to teach at the high
            school level. However, I have set my sights on eventually receiving
            a Masters in Choral Conducting and a doctorate so that I can one day
            become the choral director of the collegiate level.
          </p>
          <p>
            Thank you all for your kind generosity and I will continue to work
            hard to make my father proud!
          </p>
          <dl className="letter-social">
            <div>
              <dt>Me:</dt>
              <dd>@diego.mf.casas25</dd>
            </div>
            <div>
              <dt>BSU School of Music:</dt>
              <dd>@ballstatemusic</dd>
            </div>
            <div>
              <dt>BSU Choirs:</dt>
              <dd>@ballstatechoirs</dd>
            </div>
            <div>
              <dt>Association of Collegiate A Capella:</dt>
              <dd>@bsuaca</dd>
            </div>
            <div>
              <dt>Note to Self:</dt>
              <dd>@bsunotetoself</dd>
            </div>
            <div>
              <dt>ACDA:</dt>
              <dd>@bsuacda</dd>
            </div>
          </dl>
        </div>
      </article>
      <section
        className="site-wrap music-gallery"
        aria-labelledby="music-heading"
      >
        <h2 className="site-heading" id="music-heading">
          Diego’s life in music
        </h2>
        <div className="music-grid">
          {musicPhotos.map(({ image, alt }) => (
            <Image
              key={image.src}
              src={image}
              alt={alt}
              sizes="(min-width: 1100px) 280px, (min-width: 760px) 27vw, 48vw"
            />
          ))}
        </div>
      </section>
    </>
  )
}
