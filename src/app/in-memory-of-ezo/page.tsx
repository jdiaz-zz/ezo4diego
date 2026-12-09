import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { SimpleLayout } from '@/components/SimpleLayout'
import image1 from '@/images/photos/image-1.jpg'
import image2 from '@/images/photos/image-2.jpg'
import image3 from '@/images/photos/image-3.jpg'
import image4 from '@/images/photos/image-4.jpg'
import image5 from '@/images/photos/image-5.png'
import image6 from '@/images/photos/image-6.jpg'

const introduction =
  'Manuel was a beloved husband, father, son, brother, and friend. He touched the lives of everyone he met with his kindness, generosity, and infectious laughter. He will be deeply missed but fondly remembered by all who knew him.'

export const metadata: Metadata = {
  title: 'In Memory of Ezo',
  description: introduction,
}

const memories = [
  { image: image1, alt: 'Manuel smiling with two children outdoors' },
  { image: image5, alt: 'Manuel holding a birthday cake beside loved ones' },
  { image: image3, alt: 'Manuel and friends posing for a group selfie' },
  { image: image2, alt: 'Manuel holding an infant carrier' },
  { image: image4, alt: 'Manuel and a companion posing at an event' },
  { image: image6, alt: 'Manuel wearing sunglasses and a blue shirt' },
]

export default function InMemoryOfEzo() {
  return (
    <SimpleLayout title="Remembering Manuel “Ezo” Casas" intro={introduction}>
      <section aria-labelledby="memories-heading">
        <h2 className="site-heading" id="memories-heading">
          Photos of Ezo
        </h2>
        <div className="memory-grid">
          {memories.map(({ image, alt }) => (
            <Image
              key={image.src}
              src={image}
              alt={alt}
              sizes="(min-width: 1000px) 360px, (min-width: 560px) 50vw, 100vw"
            />
          ))}
        </div>
      </section>
      <section className="site-panel site-prose memorial-note">
        <h2 className="site-heading">Honor Ezo’s memory</h2>
        <p>
          Help fulfill Ezo’s promise to give his son, Diego, the support he
          needs to pursue his education. Thank you for honoring Manuel’s legacy
          and helping Diego reach his goals.
        </p>
        <Link href="/scholarship-fund#give" className="site-button">
          Support the fund <span aria-hidden="true">→</span>
        </Link>
      </section>
    </SimpleLayout>
  )
}
