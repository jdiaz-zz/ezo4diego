import { type Metadata } from 'next'
import Image from 'next/image'

import { CopyDonationEmail } from '@/components/CopyDonationEmail'
import { SimpleLayout } from '@/components/SimpleLayout'
import zelle from '@/images/photos/Zelle.jpg'

const introduction =
  'Manuel made a promise to help his youngest son, Diego, finish college. Family, friends, and neighbors created this fund to help keep that promise and, over time, support other young Latino students pursuing higher education.'
const donationEmail = 'ezo4diego@gmail.com'

export const metadata: Metadata = {
  title: 'The Ezo4Diego Scholarship Fund',
  description: introduction,
}

export default function ScholarshipFund() {
  return (
    <SimpleLayout title="The Ezo4Diego Scholarship Fund" intro={introduction}>
      <div className="fund-layout">
        <div className="site-prose fund-story">
          <section>
            <h2 className="site-heading">Helping Diego finish college</h2>
            <p>
              Diego studies General and Vocal Music Education at Ball State
              University. The fund’s immediate goal is to cover his remaining
              college expenses so he can focus on his studies.
            </p>
          </section>
          <section>
            <h2 className="site-heading">Supporting future students</h2>
            <p>
              The fund aims to raise $50,000–$60,000. About $22,000 was
              estimated to cover Diego’s remaining needs through graduation
              after federal aid. The plan is to place the remaining funds in an
              interest-bearing account and use the interest to fund future
              scholarships.
            </p>
          </section>
          <div className="site-panel fund-raised">
            <strong>$10,239</strong>
            <span>
              Raised as of <time dateTime="2025-03-28">March 28, 2025</time>
            </span>
          </div>
          <section>
            <h2 className="site-heading">About the fund</h2>
            <p>
              Ezo4Diego, LLC hosts this independent scholarship fund. The
              scholarship account is with Bank of America.
            </p>
            <p>
              Thank you for helping Diego finish school and for supporting the
              students who may follow.
            </p>
          </section>
        </div>
        <section
          className="site-panel give-panel"
          id="give"
          aria-labelledby="give-heading"
          tabIndex={-1}
        >
          <h2 className="site-heading" id="give-heading">
            Give with Zelle
          </h2>
          <p>Scan the QR code or enter the email address in Zelle.</p>
          <Image
            src={zelle}
            className="give-qr"
            width={190}
            alt="Zelle QR code for the Ezo4Diego Scholarship Fund"
          />
          <dl className="give-details">
            <div>
              <dt>Zelle tag</dt>
              <dd>Ezo4Diego</dd>
            </div>
            <div>
              <dt>Zelle email</dt>
              <dd>{donationEmail}</dd>
            </div>
          </dl>
          <CopyDonationEmail email={donationEmail} />
        </section>
      </div>
    </SimpleLayout>
  )
}
