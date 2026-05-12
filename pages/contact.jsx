import { Fragment, useState } from 'react';
import Head from 'next/head';
import PageProgress from 'components/PageProgress';
import NextLink from 'components/NextLink';
import SocialLinks from 'components/SocialLinks';

const WHATSAPP_NUMBER = '923112663707';

const infoCards = [
  {
    icon: 'uil-map-marker',
    title: 'Our Address',
    lines: ['Medicare Dental Clinic', 'Karachi, Pakistan'],
  },
  {
    icon: 'uil-phone',
    title: 'Phone Number',
    lines: ['+92 311 2663707', '+92 311 2663707'],
    href: 'tel:+923112663707',
  },
  {
    icon: 'uil-envelope',
    title: 'Email Address',
    lines: ['info@medicareclinic.com'],
    href: 'mailto:info@medicareclinic.com',
  },
  {
    icon: 'uil-clock',
    title: 'Working Hours',
    lines: ['Mon – Sat: 10:00 AM – 9:00 PM', 'Sunday: 12:00 PM – 6:00 PM'],
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' });

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Hello Medicare Dental Clinic,%0A%0AName: ${encodeURIComponent(form.name)}%0APhone: ${encodeURIComponent(form.phone)}%0AService: ${encodeURIComponent(form.service)}%0AMessage: ${encodeURIComponent(form.message)}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
  };

  return (
    <Fragment>
      <PageProgress />
      <Head>
        <title>Contact Us – Medicare Dental Clinic</title>
        <meta
          name="description"
          content="Get in touch with Medicare Dental Clinic in Karachi. Call, email, or visit us — our team is ready to help you book an appointment or answer any questions."
        />
      </Head>

      <main className="content-wrapper overflow-hidden">

        {/* ── Banner ── */}
        <section className="wrapper bg-color d-flex align-items-center" style={{ minHeight: '240px' }}>
          <div className="container text-center py-14">
            <h1 className="merriweather fs-42 text-white mb-3">Contact Us</h1>
            <p className="lato fs-18 text-white mb-0" style={{ opacity: 0.9 }}>
              We&apos;re here to help — reach out any time and our friendly team will respond promptly.
            </p>
          </div>
        </section>

        {/* ── Info Cards ── */}
        <section className="wrapper bg-white">
          <div className="container py-12 py-md-14">
            <div className="row g-6">
              {infoCards.map(({ icon, title, lines, href }, i) => (
                <div className="col-sm-6 col-lg-3" key={i}>
                  <div
                    className="text-center p-6 rounded h-100 d-flex flex-column align-items-center"
                    style={{ background: '#f0f6ff', border: '1px solid #d8e8f8' }}
                  >
                    <div
                      className="d-flex align-items-center justify-content-center rounded-circle mb-4"
                      style={{ width: 64, height: 64, background: '#003366' }}
                    >
                      <i className={`uil ${icon}`} style={{ fontSize: '1.75rem', color: '#fff' }} />
                    </div>
                    <h6 className="merriweather mb-3" style={{ color: '#003366' }}>{title}</h6>
                    {lines.map((line, j) =>
                      href && j === 0 ? (
                        <a key={j} href={href} className="lato mb-1 d-block" style={{ color: '#555', fontSize: '0.95rem' }}>
                          {line}
                        </a>
                      ) : (
                        <p key={j} className="lato mb-1" style={{ color: '#555', fontSize: '0.95rem' }}>{line}</p>
                      )
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Contact Form + Sidebar ── */}
        <section className="wrapper" style={{ background: '#f5f8ff' }}>
          <div className="container py-12 py-md-14">
            <div className="row g-8 align-items-start">

              {/* Form */}
              <div className="col-lg-7">
                <p className="fs-16 fw-bold text-second merriweather mb-2">Send Us a Message</p>
                <h2 className="merriweather fs-36 mb-6 text-second" style={{ lineHeight: 1.25 }}>
                  Get In Touch With Us
                </h2>

                <form onSubmit={handleSubmit}>
                  <div className="row g-4">
                    <div className="col-sm-6">
                      <div className="form-floating">
                        <input
                          type="text"
                          id="contactName"
                          name="name"
                          className="form-control"
                          placeholder="Your Name"
                          value={form.name}
                          onChange={handleChange}
                          required
                        />
                        <label htmlFor="contactName">Your Name</label>
                      </div>
                    </div>

                    <div className="col-sm-6">
                      <div className="form-floating">
                        <input
                          type="tel"
                          id="contactPhone"
                          name="phone"
                          className="form-control"
                          placeholder="Phone Number"
                          value={form.phone}
                          onChange={handleChange}
                          required
                        />
                        <label htmlFor="contactPhone">Phone Number</label>
                      </div>
                    </div>

                    <div className="col-12">
                      <div className="form-floating">
                        <select
                          id="contactService"
                          name="service"
                          className="form-select"
                          value={form.service}
                          onChange={handleChange}
                        >
                          <option value="">Select a Service (Optional)</option>
                          <option>Dental Implants</option>
                          <option>Root Canal Treatment</option>
                          <option>Cavity Filling</option>
                          <option>Orthodontics</option>
                          <option>Teeth Whitening</option>
                          <option>Wisdom Tooth Surgery</option>
                          <option>Crown &amp; Bridges</option>
                          <option>Pediatric Dentistry</option>
                          <option>General Check-Up</option>
                        </select>
                        <label htmlFor="contactService">Service of Interest</label>
                      </div>
                    </div>

                    <div className="col-12">
                      <div className="form-floating">
                        <textarea
                          id="contactMessage"
                          name="message"
                          className="form-control"
                          placeholder="Your message"
                          style={{ height: '140px', resize: 'none' }}
                          value={form.message}
                          onChange={handleChange}
                        />
                        <label htmlFor="contactMessage">Your Message (Optional)</label>
                      </div>
                    </div>

                    <div className="col-12">
                      <button
                        type="submit"
                        className="btn btn-lg rounded border-0 text-white px-8"
                        style={{ background: 'linear-gradient(90deg,#003366 0%,#1a6fa8 100%)', fontFamily: "'Merriweather',serif" }}
                      >
                        <i className="uil uil-whatsapp me-2" />
                        Send via WhatsApp
                      </button>
                    </div>
                  </div>
                </form>
              </div>

              {/* Sidebar */}
              <div className="col-lg-5">
                <div className="rounded p-6" style={{ background: '#003366' }}>
                  <h5 className="merriweather text-white mb-5">Clinic Information</h5>

                  <div className="d-flex gap-3 mb-5">
                    <div className="flex-shrink-0 mt-1">
                      <i className="uil uil-map-marker" style={{ fontSize: '1.4rem', color: '#b3e5fc' }} />
                    </div>
                    <div>
                      <p className="lato text-white mb-1 fw-bold" style={{ fontSize: '0.9rem' }}>Address</p>
                      <p className="lato mb-0" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.9rem', lineHeight: 1.7 }}>
                        Medicare Dental Clinic<br />Karachi, Pakistan
                      </p>
                    </div>
                  </div>

                  <div className="d-flex gap-3 mb-5">
                    <div className="flex-shrink-0 mt-1">
                      <i className="uil uil-phone" style={{ fontSize: '1.4rem', color: '#b3e5fc' }} />
                    </div>
                    <div>
                      <p className="lato text-white mb-1 fw-bold" style={{ fontSize: '0.9rem' }}>Phone</p>
                      <a href="tel:+923112663707" className="lato d-block" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.9rem' }}>
                        +92 311 2663707
                      </a>
                    </div>
                  </div>

                  <div className="d-flex gap-3 mb-5">
                    <div className="flex-shrink-0 mt-1">
                      <i className="uil uil-envelope" style={{ fontSize: '1.4rem', color: '#b3e5fc' }} />
                    </div>
                    <div>
                      <p className="lato text-white mb-1 fw-bold" style={{ fontSize: '0.9rem' }}>Email</p>
                      <a href="mailto:info@medicareclinic.com" className="lato d-block" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.9rem' }}>
                        info@medicareclinic.com
                      </a>
                    </div>
                  </div>

                  <div className="d-flex gap-3 mb-6">
                    <div className="flex-shrink-0 mt-1">
                      <i className="uil uil-clock" style={{ fontSize: '1.4rem', color: '#b3e5fc' }} />
                    </div>
                    <div>
                      <p className="lato text-white mb-1 fw-bold" style={{ fontSize: '0.9rem' }}>Hours</p>
                      <p className="lato mb-0" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.9rem', lineHeight: 1.8 }}>
                        Mon – Sat: 10:00 AM – 9:00 PM<br />
                        Sunday: 12:00 PM – 6:00 PM
                      </p>
                    </div>
                  </div>

                  <div className="pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.15)' }}>
                    <p className="lato text-white mb-3 fw-bold" style={{ fontSize: '0.9rem' }}>Follow Us</p>
                    <SocialLinks />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ── Google Maps ── */}
        <section className="wrapper bg-white">
          <div className="container-fluid p-0">
            <iframe
              title="Medicare Dental Clinic – Karachi Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d231736.0453614024!2d66.84731025!3d24.8607343!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e06651d4bbf%3A0x9cf92f44555a0c23!2sKarachi%2C%20Karachi%20City%2C%20Sindh%2C%20Pakistan!5e0!3m2!1sen!2s!4v1715500000000!5m2!1sen!2s"
              width="100%"
              height="420"
              style={{ border: 0, display: 'block' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="wrapper bg-color">
          <div className="container py-14 text-center">
            <h3 className="merriweather text-white mb-3 fs-30">Ready to Book Your Appointment?</h3>
            <p className="lato text-white mb-7 fs-18 mx-auto" style={{ maxWidth: '520px', opacity: 0.92 }}>
              Our team is available 7 days a week — walk in or book ahead for a time that suits you.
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
