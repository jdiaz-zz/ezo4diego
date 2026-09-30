import { type Metadata } from 'next'
import Image from 'next/image'

import { clsx } from 'clsx'

import { SimpleLayout } from '@/components/SimpleLayout'
import { Container } from '@/components/Container'


import image1 from '@/images/photos/image-1.jpg'
import image2 from '@/images/photos/image-2.jpg'
import image3 from '@/images/photos/image-3.jpg'
import image4 from '@/images/photos/image-4.jpg'
import image5 from '@/images/photos/image-6.jpg'
import zelle from '@/images/photos/Zelle.jpg'

export const metadata: Metadata = {
  title: 'In Memory of Ezo',
  description:
    'This page is currently in the works. More photos and memories will be shared here soon. Please check back later.',
}

function Photos() {
  const rotations = ['rotate-2', '-rotate-2', 'rotate-2', 'rotate-2', '-rotate-2']
  const images = [image1, image2, image3, image4, image5]

  return (
    <div className="mt-16 sm:mt-20">
      <div className="-my-4 flex justify-center gap-5 overflow-hidden py-4 sm:gap-8">
        {images.map((image, imageIndex) => (
          <div
            key={image.src}
            className={clsx(
              'relative w-44 flex-none overflow-hidden rounded-xl bg-zinc-100 sm:w-72 sm:rounded-2xl dark:bg-zinc-800',
              rotations[imageIndex % rotations.length],
            )}
          >
            <div className="aspect-9/10">
              <Image
                src={image}
                alt=""
                sizes="(min-width: 640px) 18rem, 11rem"
                className="absolute inset-0 h-full w-full object-cover"
                fill
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function InMemoryOfEzo() {
  return (
    <>
      <SimpleLayout
        title="In Memory of Ezo"
        intro="This page is currently in the works. More photos and memories will be shared here soon. Please check back later."
      />
      <Container className="mt-9">
        <div className="max-w-2xl">
          <h3 className="text-2xl font-bold tracking-tight text-zinc-800 sm:text-2xl dark:text-zinc-100">
            <i>In Loving Memory of Manuel Casas</i>
          </h3>
          <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
            Manuel was a beloved husband, father, son, brother, and friend. He touched the lives of
            everyone he met with his kindness, generosity, and infectious laughter. He will be deeply
            missed but fondly remembered by all who knew him.
          </p>
          <div className="mt-6 flex gap-6"></div>
        </div>
      </Container>
      <Photos />
      <Container className="mt-24 md:mt-28">
        <div className="mx-auto grid max-w-xl grid-cols-1 gap-y-20 lg:max-w-none lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <p>
              Please help fulfill Manuel&apos;s (Ezo&apos;s) promise to ensure his son, Diego, has
              the support he needs to pursue his education by contributing to his scholarship fund.
            </p>
            <p>
              Your donation will provide Diego with educational opportunities and resources to
              achieve his dreams. Thank you for honoring Manuel&apos;s memory and helping secure a
              bright future for Diego.
            </p>
            <p>
              To contribute, please send your donation to the following Zelle account:{' '}
              <strong>Ezo4Diego@gmail.com</strong>.
              <Image
                src={zelle}
                alt="Zelle QR code for Ezo4Diego@gmail.com"
                width={180}
                height={180}
                sizes="(max-width: 640px) 18rem, 11rem"
                className="mt-4 w-sm"
              />
            </p>
            <p>
              Your generosity will make a meaningful difference in Diego&apos;s life and help him
              reach his educational goals. Thank you for your support and for honoring Manuel&apos;s
              legacy.
            </p>
          </div>
          <div className="space-y-10 lg:pl-16 xl:pl-24">
            {/* <Newsletter /> */}
            {/* <Resume /> */}
            {/* <MemorialServices /> */}
          </div>
        </div>
      </Container>
    </>
  )
}

