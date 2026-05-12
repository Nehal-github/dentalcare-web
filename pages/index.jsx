import { Fragment } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import Hero from 'components/Hero';
import Services from 'components/Services';
import Facts from 'components/Facts';
import PageProgress from 'components/PageProgress';
import { serviceShowcase } from 'data';

const Home = () => (
  <Fragment>
    <PageProgress />
    <Head>
      <title>Medicare Dental Clinic – Trusted Dental Care in Karachi</title>
      <meta
        name="description"
        content="Medicare Dental Clinic offers expert dental care including implants, orthodontics, root canal treatment, teeth whitening, and more in Karachi, Pakistan."
      />
    </Head>

    <main className="content-wrapper overflow-hidden">
      <Hero />

      {/* ── About / Services section ── */}
      <section className="wrapper bg-white">
        <div className="container py-10 py-md-12">
          <Services />
        </div>
      </section>

      {/* ── Clinic Gallery Mosaic ── */}
      <section className="wrapper bg-grays">
        <div className="container py-10 py-md-12">
          <div className="row text-center mb-8">
            <div className="col-12">
              <p className="fs-18 fw-bold text-second merriweather mb-2">Our Clinic</p>
              <h2 className="fs-38 merriweather text-title">A Comfortable Dental Experience</h2>
            </div>
          </div>

          {/* Row 1: large left + two stacked right */}
          <div className="row g-4 mb-4">
            <div className="col-md-7">
              <figure className="rounded overflow-hidden m-0 shadow-sm" style={{ height: '340px' }}>
                <Image
                  src="/img/dent9.webp"
                  alt="Medicare Dental Clinic – Treatment Room"
                  width={800}
                  height={560}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </figure>
            </div>
            <div className="col-md-5 d-flex flex-column gap-4">
              <figure className="rounded overflow-hidden m-0 shadow-sm" style={{ flex: 1, minHeight: '150px' }}>
                <Image
                  src="/img/dent10.webp"
                  alt="Medicare Dental Clinic – Modern Equipment"
                  width={600}
                  height={340}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </figure>
              <figure className="rounded overflow-hidden m-0 shadow-sm" style={{ flex: 1, minHeight: '150px' }}>
                <Image
                  src="/img/dent11.webp"
                  alt="Medicare Dental Clinic – Patient Care"
                  width={600}
                  height={340}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ── Services Visual Showcase ── */}
      <section className="wrapper bg-white">
        <div className="container py-10 py-md-12">
          <div className="row text-center mb-8">
            <div className="col-12">
              <p className="fs-18 fw-bold text-second merriweather mb-2">What We Offer</p>
              <h2 className="fs-38 merriweather text-title">Our Dental Services</h2>
              <p className="lato fs-18 mx-auto" style={{ color: '#666', maxWidth: '580px' }}>
                Comprehensive dental care under one roof — explore our full range of treatments.
              </p>
            </div>
          </div>

          <div className="row g-4">
            {serviceShowcase.map(({ id, title, href, img }) => (
              <div className="col-6 col-md-4 col-lg-3" key={id}>
                <Link href={href} className="d-block text-decoration-none service-showcase-card rounded overflow-hidden shadow-sm">
                  <div style={{ position: 'relative', height: '220px' }}>
                    <Image
                      src={img}
                      alt={title}
                      width={400}
                      height={300}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                    <div className="service-showcase-overlay">
                      <p className="merriweather text-white mb-1 fw-bold" style={{ fontSize: '0.9rem', lineHeight: 1.3 }}>{title}</p>
                      <span className="lato text-white" style={{ fontSize: '0.75rem', opacity: 0.85 }}>Learn More →</span>
                    </div>
                  </div>
                </Link>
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
    </main>
  </Fragment>
);

export default Home;
