import { Fragment } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import PageProgress from 'components/PageProgress';
import NextLink from 'components/NextLink';
import Facts from 'components/Facts';

const whyItems = [
  { icon: 'uil-award',         title: '10+ Years of Excellence',   text: 'A decade of trusted dental care serving thousands of families across Karachi with consistent, measurable results.' },
  { icon: 'uil-user-md',       title: 'Certified Specialists',     text: 'Every dentist on our team holds advanced certifications and regularly attends continuing education programmes.' },
  { icon: 'uil-microscope',    title: 'Modern Technology',         text: 'Digital X-rays, 3D imaging, LED curing lights, and rotary endodontics — we invest in the best tools for your care.' },
  { icon: 'uil-heart',         title: 'Patient-First Philosophy',  text: 'Treatment plans are built around your goals, comfort, and budget — never pushed towards unnecessary procedures.' },
  { icon: 'uil-shield-check',  title: 'Hospital-Grade Hygiene',    text: 'Strict autoclave sterilisation protocols and single-use consumables ensure a safe, infection-free environment.' },
  { icon: 'uil-money-bill',    title: 'Transparent Pricing',       text: 'No surprise bills. We discuss all costs upfront and offer flexible options to make quality care accessible for everyone.' },
];

const highlights = [
  ['20,000+', "Patients Treated"],
  ['10+',     'Years of Experience'],
  ['8',       'Specialist Services'],
  ['100%',    'Sterilised Instruments'],
];

export default function About() {
  return (
    <Fragment>
      <PageProgress />
      <Head>
        <title>About Us – Medicare Dental Clinic</title>
        <meta
          name="description"
          content="Learn about Medicare Dental Clinic in Karachi — our story, mission, expert team, and the values that have made us the trusted choice for 10+ years."
        />
      </Head>

      <main className="content-wrapper overflow-hidden">

        {/* ── Banner ── */}
        <section className="wrapper bg-color d-flex align-items-center" style={{ minHeight: '240px' }}>
          <div className="container text-center py-14">
            <h1 className="merriweather fs-42 text-white mb-3">About Medicare Dental Clinic</h1>
            <p className="lato fs-18 text-white mb-0" style={{ opacity: 0.9 }}>
              Trusted dental care in Karachi — built on expertise, compassion, and lasting results.
            </p>
          </div>
        </section>

        {/* ── Our Story ── */}
        <section className="wrapper bg-white">
          <div className="container py-12 py-md-14">
            <div className="row gx-lg-10 gx-xl-14 gy-10 align-items-center">

              {/* Image mosaic */}
              <div className="col-lg-5">
                <div className="row g-3">
                  <div className="col-12">
                    <figure className="rounded overflow-hidden m-0 shadow">
                      <Image
                        src="/img/dent9.webp"
                        alt="Medicare Dental Clinic – Modern Treatment Room"
                        width={700}
                        height={460}
                        style={{ width: '100%', height: 'auto', display: 'block' }}
                        priority
                      />
                    </figure>
                  </div>
                  <div className="col-6">
                    <figure className="rounded overflow-hidden m-0 shadow-sm">
                      <Image
                        src="/img/dent10.webp"
                        alt="Medicare Dental Clinic – Dental Equipment"
                        width={350}
                        height={240}
                        style={{ width: '100%', height: '160px', objectFit: 'cover', display: 'block' }}
                      />
                    </figure>
                  </div>
                  <div className="col-6">
                    <figure className="rounded overflow-hidden m-0 shadow-sm">
                      <Image
                        src="/img/dent11.webp"
                        alt="Medicare Dental Clinic – Patient Care in Progress"
                        width={350}
                        height={240}
                        style={{ width: '100%', height: '160px', objectFit: 'cover', display: 'block' }}
                      />
                    </figure>
                  </div>
                </div>
              </div>

              {/* Story text */}
              <div className="col-lg-7">
                <p className="fs-16 fw-bold text-second merriweather mb-2">Our Story</p>
                <h2 className="merriweather fs-38 mb-5 text-second" style={{ lineHeight: 1.25 }}>
                  A Decade of Smiles,<br />One Patient at a Time
                </h2>
                <p className="lato fs-18 mb-5 text-justify" style={{ color: '#555', lineHeight: 1.85 }}>
                  Medicare Dental Clinic was founded with one unwavering goal: to provide exceptional dental care that genuinely improves people's lives. For over ten years, we have been the trusted dental destination for families across Karachi — delivering reliable, compassionate, and affordable treatment across all dental specialities.
                </p>
                <p className="lato fs-18 mb-7 text-justify" style={{ color: '#555', lineHeight: 1.85 }}>
                  We believe that every patient deserves personalised attention, transparent communication, and the highest clinical standards — regardless of the complexity of their treatment. From a child's very first check-up to a complex full-mouth restoration, our team approaches every case with equal dedication, precision, and care.
                </p>

                {/* Highlight stats */}
                <div className="row g-3">
                  {highlights.map(([num, label]) => (
                    <div className="col-6 col-sm-3" key={label}>
                      <div className="text-center py-4 px-2 rounded" style={{ background: '#f0f6ff' }}>
                        <p className="merriweather fw-bold mb-1 fs-26" style={{ color: '#003366' }}>{num}</p>
                        <p className="lato mb-0" style={{ color: '#666', fontSize: '0.8rem', lineHeight: 1.4 }}>{label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Meet Our Team ── */}
        <section className="wrapper" style={{ background: '#f5f8ff' }}>
          <div className="container py-12 py-md-14">
            <div className="row gx-lg-10 gx-xl-14 gy-10 align-items-center">

              {/* Text */}
              <div className="col-lg-6 order-lg-1 order-2">
                <p className="fs-16 fw-bold text-second merriweather mb-2">The People Behind Your Smile</p>
                <h2 className="merriweather fs-38 mb-5 text-second" style={{ lineHeight: 1.25 }}>
                  Meet Our Expert Team
                </h2>
                <p className="lato fs-18 mb-5 text-justify" style={{ color: '#555', lineHeight: 1.85 }}>
                  Our team of certified dental professionals brings together decades of combined experience across all major dental specialities. Each member of the Medicare Dental Clinic family is committed to ongoing education and training, ensuring they deliver care aligned with the very latest advances in modern dentistry.
                </p>
                <p className="lato fs-18 mb-7 text-justify" style={{ color: '#555', lineHeight: 1.85 }}>
                  Beyond their clinical skills, our team is known for their warmth, patience, and genuine care for every patient. We understand that dental visits can be anxiety-provoking — which is why we go above and beyond to make your experience as comfortable, reassuring, and pleasant as possible, every single visit.
                </p>
                <NextLink
                  href="/appointment"
                  title="Book an Appointment"
                  className="btn btn-lg rounded border-0 text-white"
                  style={{ background: 'linear-gradient(90deg,#003366 0%,#1a6fa8 100%)', fontFamily: "'Merriweather',serif" }}
                />
              </div>

              {/* Team image */}
              <div className="col-lg-6 order-lg-2 order-1">
                <figure className="rounded overflow-hidden m-0 shadow">
                  <Image
                    src="/img/dentteam.webp"
                    alt="Medicare Dental Clinic – Our Expert Dental Team"
                    width={700}
                    height={520}
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                  />
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* ── Why Choose Us ── */}
        <section className="wrapper bg-white">
          <div className="container py-12 py-md-14">
            <div className="row text-center mb-10">
              <div className="col-12">
                <p className="fs-16 fw-bold text-second merriweather mb-2">Why Patients Trust Us</p>
                <h2 className="merriweather fs-38 text-second">Why Choose Medicare Dental Clinic?</h2>
              </div>
            </div>

            <div className="row g-6">
              {whyItems.map(({ icon, title, text }, i) => (
                <div className="col-md-6 col-lg-4" key={i}>
                  <div className="d-flex gap-4 align-items-start h-100">
                    <div
                      className="d-flex align-items-center justify-content-center rounded flex-shrink-0"
                      style={{ width: 58, height: 58, background: '#eaf3ff' }}
                    >
                      <i className={`uil ${icon}`} style={{ fontSize: '1.6rem', color: '#003366' }} />
                    </div>
                    <div>
                      <h5 className="merriweather mb-2" style={{ color: '#003366', fontSize: '1rem' }}>{title}</h5>
                      <p className="lato mb-0" style={{ color: '#666', lineHeight: 1.8, fontSize: '0.95rem' }}>{text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Clinic Photo Strip ── */}
        <section className="wrapper bg-grays">
          <div className="container py-10">
            <div className="row g-3">
              {[
                { src: '/img/dent5.webp', alt: 'Clinic interior' },
                { src: '/img/dent6.webp', alt: 'Dental equipment' },
                { src: '/img/dent7.webp', alt: 'Treatment chair' },
                { src: '/img/dimplant.webp', alt: 'Implant procedure' },
                { src: '/img/ortho.webp',    alt: 'Orthodontic braces' },
                { src: '/img/cavity.webp',   alt: 'Cavity filling' },
              ].map(({ src, alt }, i) => (
                <div className="col-4 col-md-2" key={i}>
                  <figure className="rounded overflow-hidden m-0 shadow-sm">
                    <Image
                      src={src}
                      alt={`Medicare Dental Clinic – ${alt}`}
                      width={260}
                      height={200}
                      style={{ width: '100%', height: '120px', objectFit: 'cover', display: 'block' }}
                    />
                  </figure>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Facts ── */}
        <section className="wrapper facts">
          <div className="container py-12 py-md-14 justify-content-center">
            <Facts />
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="wrapper bg-color">
          <div className="container py-14 text-center">
            <h3 className="merriweather text-white mb-3 fs-30">Ready for a Healthier Smile?</h3>
            <p className="lato text-white mb-7 fs-18 mx-auto" style={{ maxWidth: '540px', opacity: 0.92 }}>
              Join over 20,000 patients who trust Medicare Dental Clinic for outstanding, compassionate dental care.
            </p>
            <NextLink
              href="/appointment"
              title="Book an Appointment"
              className="btn btn-lg rounded px-8"
              style={{ backgroundColor: '#fff', color: '#003366', border: 'none', fontFamily: "'Merriweather',serif", fontWeight: 700 }}
            />
          </div>
        </section>

      </main>
    </Fragment>
  );
}
