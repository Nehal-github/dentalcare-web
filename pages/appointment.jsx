import { Fragment } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import PageProgress from 'components/PageProgress';
import BookingForm from 'components/BookingForm';

const Appointment = () => (
  <Fragment>
    <PageProgress />
    <Head>
      <title>Book an Appointment – Medicare Dental Clinic</title>
      <meta
        name="description"
        content="Book a dental appointment at Medicare Dental Clinic. Select your service, preferred date and time, and we'll confirm your slot right away."
      />
    </Head>

    <main className="content-wrapper overflow-hidden">
      {/* Page Banner */}
      <section
        className="wrapper bg-color d-flex align-items-center"
        style={{ minHeight: '220px' }}
      >
        <div className="container text-center py-12">
          <h1 className="merriweather fs-42 text-white mb-2">Book an Appointment</h1>
          <p className="lato fs-18 text-white mb-0">
            Fill in the form below and we'll confirm your slot via WhatsApp.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="wrapper bg-white">
        <div className="container py-12 py-md-14">
          <div className="row g-8 align-items-start">
            {/* Team sidebar */}
            <div className="col-lg-4 d-none d-lg-block">
              <figure className="rounded overflow-hidden m-0 shadow-sm mb-6">
                <Image
                  src="/img/dentteam.webp"
                  alt="Medicare Dental Clinic – Our Expert Team"
                  width={600}
                  height={750}
                  style={{ width: '100%', height: 'auto' }}
                />
              </figure>
              <div className="rounded p-5" style={{ backgroundColor: '#003366' }}>
                <h4 className="merriweather text-white mb-4 fs-20">Why Choose Us?</h4>
                <ul className="list-unstyled text-white lato mb-0" style={{ fontSize: '0.95rem', lineHeight: '2' }}>
                  <li>✓ 10+ Years of Excellence</li>
                  <li>✓ Certified Dental Specialists</li>
                  <li>✓ State-of-the-Art Equipment</li>
                  <li>✓ Hygienic &amp; Safe Environment</li>
                  <li>✓ Affordable Treatment Plans</li>
                </ul>
              </div>
            </div>

            {/* Main content */}
            <div className="col-lg-8">
              {/* Info Cards */}
              <div className="row g-4 mb-10">
                <div className="col-md-4">
                  <div className="card border-0 shadow-sm text-center p-4 h-100">
                    <i
                      className="uil uil-phone-volume mb-3"
                      style={{ fontSize: '2rem', color: '#003366' }}
                    />
                    <h6 className="merriweather mb-1" style={{ color: '#003366' }}>Call Us</h6>
                    <a href="tel:+923112663707" className="lato" style={{ color: '#555' }}>
                      +92 311 2663707
                    </a>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card border-0 shadow-sm text-center p-4 h-100">
                    <i
                      className="uil uil-clock mb-3"
                      style={{ fontSize: '2rem', color: '#003366' }}
                    />
                    <h6 className="merriweather mb-1" style={{ color: '#003366' }}>Opening Hours</h6>
                    <p className="lato mb-0" style={{ color: '#555' }}>
                      Mon – Sat<br />10am–2pm &amp; 5pm–8pm
                    </p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card border-0 shadow-sm text-center p-4 h-100">
                    <i
                      className="uil uil-envelope mb-3"
                      style={{ fontSize: '2rem', color: '#003366' }}
                    />
                    <h6 className="merriweather mb-1" style={{ color: '#003366' }}>Email Us</h6>
                    <a href="mailto:info@medicareclinic.com" className="lato" style={{ color: '#555' }}>
                      info@medicareclinic.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Booking Form Card */}
              <div className="card border-0 shadow-sm p-6 p-md-8">
                <h2
                  className="merriweather fs-28 mb-2 text-center"
                  style={{ color: '#003366' }}
                >
                  Request an Appointment
                </h2>
                <p className="lato text-center mb-7" style={{ color: '#777' }}>
                  All fields marked with * are required.
                </p>
                <BookingForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  </Fragment>
);

export default Appointment;
