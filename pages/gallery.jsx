import { Fragment, useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import PageProgress from 'components/PageProgress';
import NextLink from 'components/NextLink';

const categories = [
  { id: 'all',          label: 'All Photos' },
  { id: 'implants',     label: 'Dental Implants' },
  { id: 'rootcanal',    label: 'Root Canal' },
  { id: 'cavity',       label: 'Cavity Filling' },
  { id: 'ortho',        label: 'Orthodontics' },
  { id: 'whitening',    label: 'Teeth Whitening' },
  { id: 'surgery',      label: 'Wisdom Tooth' },
  { id: 'crown',        label: 'Crown & Bridges' },
  { id: 'pediatric',    label: 'Pediatric' },
  { id: 'clinic',       label: 'Our Clinic' },
];

const galleryItems = [
  // Dental Implants
  { src: '/img/dimplant.webp',   alt: 'Dental Implant Procedure',          cat: 'implants' },
  { src: '/img/dimplant1.webp',  alt: 'Dental Implant Close-up',           cat: 'implants' },
  { src: '/img/dimplant2.webp',  alt: 'Implant Placement',                 cat: 'implants' },
  { src: '/img/dimplant3.webp',  alt: 'Implant Crown Fitting',             cat: 'implants' },
  { src: '/img/dimplant4.webp',  alt: 'Dental Implant Result',             cat: 'implants' },
  // Root Canal
  { src: '/img/rootcanal.webp',  alt: 'Root Canal Treatment',              cat: 'rootcanal' },
  { src: '/img/rootcanal1.webp', alt: 'Endodontic Procedure',              cat: 'rootcanal' },
  { src: '/img/rootcanal2.webp', alt: 'Root Canal Instruments',            cat: 'rootcanal' },
  // Cavity Filling
  { src: '/img/cavity.webp',     alt: 'Cavity Filling Treatment',          cat: 'cavity' },
  { src: '/img/cavity1.webp',    alt: 'Composite Resin Filling',           cat: 'cavity' },
  { src: '/img/cavity2.webp',    alt: 'Tooth Decay Removal',               cat: 'cavity' },
  { src: '/img/cavity3.webp',    alt: 'Dental Filling Result',             cat: 'cavity' },
  { src: '/img/cavity4.webp',    alt: 'Tooth Restoration',                 cat: 'cavity' },
  // Orthodontics
  { src: '/img/ortho.webp',      alt: 'Orthodontic Braces',                cat: 'ortho' },
  { src: '/img/ortho1.webp',     alt: 'Metal Braces Treatment',            cat: 'ortho' },
  { src: '/img/ortho2.webp',     alt: 'Orthodontic Adjustment',            cat: 'ortho' },
  { src: '/img/ortho3.webp',     alt: 'Ceramic Braces',                    cat: 'ortho' },
  { src: '/img/ortho4.webp',     alt: 'Teeth Alignment',                   cat: 'ortho' },
  { src: '/img/ortho5.webp',     alt: 'Smile After Orthodontics',          cat: 'ortho' },
  // Teeth Whitening
  { src: '/img/twhitening.webp',  alt: 'Professional Teeth Whitening',     cat: 'whitening' },
  { src: '/img/twhitening1.webp', alt: 'Whitening Treatment in Progress',  cat: 'whitening' },
  { src: '/img/twhitening3.webp', alt: 'Bright Smile After Whitening',     cat: 'whitening' },
  // Wisdom Tooth Surgery
  { src: '/img/wtsurgery.webp',  alt: 'Wisdom Tooth Extraction',           cat: 'surgery' },
  { src: '/img/wtsurgery1.webp', alt: 'Oral Surgery Procedure',            cat: 'surgery' },
  { src: '/img/wtsurgery2.webp', alt: 'Wisdom Tooth X-Ray',                cat: 'surgery' },
  { src: '/img/wtsurgery3.webp', alt: 'Post-Extraction Care',              cat: 'surgery' },
  { src: '/img/wtsurgery4.webp', alt: 'Surgical Instruments',              cat: 'surgery' },
  // Crown & Bridges
  { src: '/img/crown.webp',      alt: 'Dental Crown Restoration',          cat: 'crown' },
  { src: '/img/crown1.webp',     alt: 'Porcelain Crown Fitting',           cat: 'crown' },
  { src: '/img/crown2.webp',     alt: 'Dental Bridge Procedure',           cat: 'crown' },
  // Pediatric Dentistry
  { src: '/img/peditiatric.webp',  alt: 'Pediatric Dental Checkup',        cat: 'pediatric' },
  { src: '/img/peditiatric1.webp', alt: 'Child Dental Treatment',          cat: 'pediatric' },
  { src: '/img/peditiatric2.webp', alt: 'Kids Dental Care',                cat: 'pediatric' },
  { src: '/img/peditiatric3.webp', alt: 'Gentle Pediatric Dentistry',      cat: 'pediatric' },
  { src: '/img/peditiatric4.webp', alt: 'Children\'s Oral Health',         cat: 'pediatric' },
  // Our Clinic
  { src: '/img/dent9.webp',      alt: 'Medicare Clinic Treatment Room',    cat: 'clinic' },
  { src: '/img/dent10.webp',     alt: 'Modern Dental Equipment',           cat: 'clinic' },
  { src: '/img/dent11.webp',     alt: 'Patient Care in Progress',          cat: 'clinic' },
  { src: '/img/dent5.webp',      alt: 'Clinic Interior',                   cat: 'clinic' },
  { src: '/img/dent6.webp',      alt: 'Dental Chair Area',                 cat: 'clinic' },
  { src: '/img/dent7.webp',      alt: 'Sterilisation & Equipment',         cat: 'clinic' },
  { src: '/img/dentteam.webp',   alt: 'Our Expert Dental Team',            cat: 'clinic' },
];

export default function Gallery() {
  const [active, setActive] = useState('all');

  const visible = active === 'all' ? galleryItems : galleryItems.filter((item) => item.cat === active);

  return (
    <Fragment>
      <PageProgress />
      <Head>
        <title>Gallery – Medicare Dental Clinic</title>
        <meta
          name="description"
          content="Browse the Medicare Dental Clinic gallery — photos of our modern clinic, dental procedures, equipment, and patient treatments in Karachi."
        />
      </Head>

      <main className="content-wrapper overflow-hidden">

        {/* ── Banner ── */}
        <section className="wrapper bg-color d-flex align-items-center" style={{ minHeight: '240px' }}>
          <div className="container text-center py-14">
            <h1 className="merriweather fs-42 text-white mb-3">Our Gallery</h1>
            <p className="lato fs-18 text-white mb-0" style={{ opacity: 0.9 }}>
              A closer look at our clinic, procedures, and the smiles we help create every day.
            </p>
          </div>
        </section>

        {/* ── Filter Tabs + Grid ── */}
        <section className="wrapper bg-white">
          <div className="container py-12 py-md-14">

            {/* Filter buttons */}
            <div className="d-flex flex-wrap justify-content-center gap-2 mb-10">
              {categories.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => setActive(id)}
                  className={active === id ? 'gallery-filter-btn active-filter-btn' : 'gallery-filter-btn inactive-filter-btn'}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Image grid */}
            <div className="row g-3">
              {visible.map(({ src, alt }, i) => (
                <div className="col-6 col-md-4 col-lg-3" key={`${src}-${i}`}>
                  <div className="gallery-item rounded overflow-hidden shadow-sm">
                    <Image
                      src={src}
                      alt={`Medicare Dental Clinic – ${alt}`}
                      width={400}
                      height={300}
                      style={{ width: '100%', height: '200px', objectFit: 'cover', display: 'block' }}
                    />
                    <div className="gallery-item-caption">
                      <p className="lato mb-0" style={{ color: '#fff', fontSize: '0.8rem', lineHeight: 1.4, textAlign: 'center' }}>
                        {alt}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {visible.length === 0 && (
              <p className="text-center lato mt-6" style={{ color: '#999' }}>No images in this category yet.</p>
            )}
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="wrapper bg-color">
          <div className="container py-14 text-center">
            <h3 className="merriweather text-white mb-3 fs-30">Impressed by What You See?</h3>
            <p className="lato text-white mb-7 fs-18 mx-auto" style={{ maxWidth: '520px', opacity: 0.92 }}>
              Experience our modern clinic and expert team in person — book your appointment today.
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
