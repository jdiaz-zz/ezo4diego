import { type Metadata } from 'next'

import { SimpleLayout } from '@/components/SimpleLayout'

export const metadata: Metadata = {
  title: 'Memorial Services',
  description:
    'Details for the March 6, 2026 memorial services for Manuel “Ezo” Casas in Munster, Indiana.',
}

const services = [
  {
    title: 'Funeral service',
    time: '10:00 AM',
    dateTime: '2026-03-06T10:00',
    venue: 'St. Thomas More',
    address: '8501 Calumet Ave., Munster, IN 46321',
    note: 'Visitation was scheduled from 9:15 AM until the start of the service.',
    directions: 'https://maps.app.goo.gl/FhveGjHvC1CX1mQU6?g_st=ic',
    map: 'https://www.google.com/maps?q=8501+Calumet+Ave,+Munster,+IN+46321&output=embed',
  },
  {
    title: 'Memorial luncheon',
    time: '11:30 AM',
    dateTime: '2026-03-06T11:30',
    venue: 'Community Park Social Center',
    address: '8751 Lions Club Dr., Munster, IN 46321',
    note: 'Family and friends were invited to share a meal and stories after the service.',
    directions: 'https://maps.app.goo.gl/XD3Vq2STrjiKdFH19?g_st=ic',
    map: 'https://www.google.com/maps?q=8751+Lions+Club+Dr,+Munster,+IN+46321&output=embed',
  },
]

export default function MemorialServices() {
  return (
    <SimpleLayout
      title="Memorial services"
      intro="Service details for Friday, March 6, 2026, in Munster, Indiana. Thank you to everyone who offered their support, prayers, and kindness as we remembered Ezo."
    >
      <div className="service-grid">
        {services.map(
          ({
            title,
            time,
            dateTime,
            venue,
            address,
            note,
            directions,
            map,
          }) => (
            <article className="site-panel service-card" key={title}>
              <time className="site-kicker" dateTime={dateTime}>
                {time}
              </time>
              <h2 className="site-heading">{title}</h2>
              <p>
                <strong>{venue}</strong>
                <br />
                {address}
              </p>
              <p>{note}</p>
              <a className="site-text-link" href={directions}>
                Directions to {venue} <span aria-hidden="true">↗︎</span>
              </a>
              <iframe
                title={`Map of ${venue}`}
                src={map}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </article>
          ),
        )}
      </div>
    </SimpleLayout>
  )
}
