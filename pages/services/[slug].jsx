import { Fragment } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import PageProgress from 'components/PageProgress';
import NextLink from 'components/NextLink';
import { servicesData } from 'data';

function galleryColClass(count) {
  if (count === 2) return 'col-sm-6';
  if (count === 4) return 'col-6 col-md-6 col-lg-3';
  if (count === 5) return 'col-6 col-md-4';
  return 'col-6 col-md-4';
}

export default function ServicePage({ service }) {
  if (!service) return null;

  const [mainImg, ...galleryImgs] = service.images;
  const colClass = galleryColClass(galleryImgs.length);

  return (
    <Fragment>
      <PageProgress />
      <Head>
        <title>{service.title} – Medicare Dental Clinic</title>
        <meta name="description" content={service.metaDescription} />
      </Head>

      <main className="content-wrapper overflow-hidden">

        {/* ── Banner ── */}
        <section className="wrapper bg-color d-flex align-items-center" style={{ minHeight: '240px' }}>
          <div className="container text-center py-14">
            <h1 className="merriweather fs-42 text-white mb-3">{service.title}</h1>
            <p className="lato fs-18 text-white mb-0" style={{ opacity: 0.9 }}>
              {service.tagline}
            </p>
          </div>
        </section>

        {/* ── Overview: main image + description ── */}
        <section className="wrapper bg-white">
          <div className="container py-12 py-md-14">
            <div className="row gx-lg-8 gx-xl-14 gy-10 align-items-start">

              {/* Main image */}
              <div className="col-lg-5">
                <figure className="rounded overflow-hidden m-0 shadow">
                  <Image
                    src={mainImg}
                    alt={service.title}
                    width={700}
                    height={520}
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                    priority
                  />
                </figure>

                {/* Show first 2 gallery images below main on desktop */}
                {galleryImgs.length >= 2 && (
                  <div className="row g-3 mt-3 d-none d-lg-flex">
                    {galleryImgs.slice(0, 2).map((img, i) => (
                      <div className="col-6" key={i}>
                        <figure className="rounded overflow-hidden m-0 shadow-sm service-thumb">
                          <Image
                            src={img}
                            alt={`${service.title} – view ${i + 2}`}
                            width={350}
                            height={240}
                            style={{ width: '100%', height: '160px', objectFit: 'cover', display: 'block' }}
                          />
                        </figure>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Text content */}
              <div className="col-lg-7">
                <div className="d-flex align-items-center mb-5 gap-3">
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{ width: 68, height: 68, background: '#eaf3ff' }}
                  >
                    <Image
                      src={service.icon}
                      alt={`${service.title} icon`}
                      width={40}
                      height={40}
                    />
                  </div>
                  <h2 className="merriweather fs-34 mb-0 text-second lh-sm">
                    {service.sectionTitle}
                  </h2>
                </div>

                <p className="lato fs-18 mb-7 text-justify" style={{ color: '#555', lineHeight: 1.85 }}>
                  {service.description}
                </p>

                <div
                  className="rounded p-6 mb-7"
                  style={{ background: '#f0f6ff', borderLeft: '4px solid #003366' }}
                >
                  <h3 className="merriweather fs-20 mb-4 text-second">Step-by-Step Procedure</h3>
                  <ol className="lato mb-0 ps-4" style={{ color: '#444', lineHeight: 2, fontSize: '0.95rem' }}>
                    {service.procedure.map((step, i) => (
                      <li key={i} className="mb-1">{step}</li>
                    ))}
                  </ol>
                </div>

                <NextLink
                  href="/appointment"
                  title="Book an Appointment →"
                  className="btn btn-lg rounded border-0 text-white px-8"
                  style={{ background: 'linear-gradient(90deg, #003366 0%, #1a6fa8 100%)', fontFamily: "'Merriweather', serif" }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── Image Gallery ── */}
        {galleryImgs.length > 0 && (
          <section className="wrapper" style={{ background: '#f5f8ff' }}>
            <div className="container py-12 py-md-14">
              <div className="row text-center mb-8">
                <div className="col-12">
                  <p className="fs-16 fw-bold text-second merriweather mb-2">Visual Guide</p>
                  <h2 className="merriweather fs-36 text-second">Procedure in Detail</h2>
                  <p className="lato" style={{ color: '#777', fontSize: '1rem' }}>
                    A closer look at what to expect during your {service.title.toLowerCase()} treatment.
                  </p>
                </div>
              </div>

              {/* Mobile: show ALL gallery images */}
              {/* Desktop: skip first 2 (already shown as thumbnails below main image) */}
              <div className="row g-4 d-lg-none">
                {galleryImgs.map((img, i) => (
                  <div className={colClass} key={i}>
                    <figure className="rounded overflow-hidden m-0 shadow-sm service-gallery-card">
                      <Image
                        src={img}
                        alt={`${service.title} – view ${i + 2}`}
                        width={600}
                        height={420}
                        style={{ width: '100%', height: '200px', objectFit: 'cover', display: 'block' }}
                      />
                    </figure>
                  </div>
                ))}
              </div>

              {/* Desktop: show remaining images (after first 2 shown as thumbnails) */}
              {galleryImgs.length > 2 && (
                <div className="row g-4 d-none d-lg-flex">
                  {galleryImgs.slice(2).map((img, i) => (
                    <div className={galleryColClass(galleryImgs.slice(2).length)} key={i}>
                      <figure className="rounded overflow-hidden m-0 shadow-sm service-gallery-card">
                        <Image
                          src={img}
                          alt={`${service.title} – view ${i + 3}`}
                          width={600}
                          height={420}
                          style={{ width: '100%', height: '260px', objectFit: 'cover', display: 'block' }}
                        />
                      </figure>
                    </div>
                  ))}
                </div>
              )}

              {/* If only 1-2 gallery images, show them for desktop too */}
              {galleryImgs.length <= 2 && (
                <div className="row g-4 d-none d-lg-flex">
                  {galleryImgs.map((img, i) => (
                    <div className="col-md-6" key={i}>
                      <figure className="rounded overflow-hidden m-0 shadow-sm service-gallery-card">
                        <Image
                          src={img}
                          alt={`${service.title} – view ${i + 2}`}
                          width={700}
                          height={480}
                          style={{ width: '100%', height: '300px', objectFit: 'cover', display: 'block' }}
                        />
                      </figure>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* ── Benefits ── */}
        <section className="wrapper bg-white">
          <div className="container py-12 py-md-14">
            <div className="row text-center mb-8">
              <div className="col-12">
                <p className="fs-16 fw-bold text-second merriweather mb-2">Why Choose Us</p>
                <h2 className="merriweather fs-36 text-second">Benefits of {service.title}</h2>
              </div>
            </div>
            <div className="row g-5 justify-content-center">
              {service.benefits.map((benefit, i) => (
                <div className="col-md-4" key={i}>
                  <div
                    className="card border-0 h-100 text-center p-6 rounded"
                    style={{ background: '#f0f6ff' }}
                  >
                    <i
                      className={`uil ${benefit.icon} mb-4`}
                      style={{ fontSize: '2.4rem', color: '#003366' }}
                    />
                    <h5 className="merriweather mb-3" style={{ color: '#003366' }}>
                      {benefit.title}
                    </h5>
                    <p className="lato mb-0" style={{ color: '#666', fontSize: '0.95rem', lineHeight: 1.8 }}>
                      {benefit.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="wrapper bg-color">
          <div className="container py-14 text-center">
            <h3 className="merriweather text-white mb-3 fs-30">Ready to Get Started?</h3>
            <p className="lato text-white mb-7 fs-18 mx-auto" style={{ maxWidth: '560px', opacity: 0.92 }}>
              Schedule your appointment today and take the first step towards a healthier, more confident smile.
            </p>
            <NextLink
              href="/appointment"
              title="Book an Appointment"
              className="btn btn-lg rounded px-8"
              style={{
                backgroundColor: '#fff',
                color: '#003366',
                border: 'none',
                fontFamily: "'Merriweather', serif",
                fontWeight: 700,
              }}
            />
          </div>
        </section>

      </main>
    </Fragment>
  );
}

export async function getStaticPaths() {
  return {
    paths: servicesData.map(s => ({ params: { slug: s.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const service = servicesData.find(s => s.slug === params.slug) ?? null;
  return { props: { service } };
}
