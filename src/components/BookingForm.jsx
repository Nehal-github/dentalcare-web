import { useState } from 'react';
import { services } from '../data';

const WHATSAPP_NUMBER = '923112663707';

const timeSlots = [
  'Morning (10am – 12pm)',
  'Afternoon (12pm – 2pm)',
  'Evening (5pm – 8pm)',
];

const initialState = {
  name: '',
  phone: '',
  service: '',
  date: '',
  time: '',
  message: '',
};

const BookingForm = () => {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required.';
    if (!form.phone.trim()) e.phone = 'Phone number is required.';
    if (!form.service) e.service = 'Please select a service.';
    if (!form.date) e.date = 'Please choose a preferred date.';
    if (!form.time) e.time = 'Please choose a preferred time.';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const buildMessage = () => {
    const lines = [
      '*New Appointment Request – Medicare Dental Clinic*',
      '',
      `*Name:* ${form.name}`,
      `*Phone:* ${form.phone}`,
      `*Service:* ${form.service}`,
      `*Preferred Date:* ${form.date}`,
      `*Preferred Time:* ${form.time}`,
    ];
    if (form.message.trim()) lines.push(`*Message:* ${form.message}`);
    return encodeURIComponent(lines.join('\n'));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${buildMessage()}`, '_blank');
  };

  const handleNewBooking = () => {
    setForm(initialState);
    setErrors({});
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="text-center py-10">
        <div className="mb-4">
          <i className="uil uil-check-circle text-success" style={{ fontSize: '4rem' }} />
        </div>
        <h3 className="merriweather fs-28 mb-3" style={{ color: '#003366' }}>
          Appointment Request Sent!
        </h3>
        <p className="lato fs-18 mb-6" style={{ color: '#555' }}>
          Your request has been forwarded to us via WhatsApp. We'll confirm your appointment
          shortly at <strong>+92 311 2663707</strong>.
        </p>
        <button
          onClick={handleNewBooking}
          className="btn btn-lg bg-color text-white border-0 merriweather"
        >
          Book Another Appointment
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="row g-4">
        {/* Full Name */}
        <div className="col-md-6">
          <div className="form-floating">
            <input
              type="text"
              id="name"
              name="name"
              className={`form-control lato${errors.name ? ' is-invalid' : ''}`}
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
            />
            <label htmlFor="name" className="lato">Full Name *</label>
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>
        </div>

        {/* Phone */}
        <div className="col-md-6">
          <div className="form-floating">
            <input
              type="tel"
              id="phone"
              name="phone"
              className={`form-control lato${errors.phone ? ' is-invalid' : ''}`}
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
            />
            <label htmlFor="phone" className="lato">Phone Number *</label>
            {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
          </div>
        </div>

        {/* Service */}
        <div className="col-md-6">
          <div className="form-floating">
            <select
              id="service"
              name="service"
              className={`form-select lato${errors.service ? ' is-invalid' : ''}`}
              value={form.service}
              onChange={handleChange}
            >
              <option value="">-- Select a Service --</option>
              {services.map(({ id, title }) => (
                <option key={id} value={title}>{title}</option>
              ))}
            </select>
            <label htmlFor="service" className="lato">Service *</label>
            {errors.service && <div className="invalid-feedback">{errors.service}</div>}
          </div>
        </div>

        {/* Preferred Date */}
        <div className="col-md-3">
          <div className="form-floating">
            <input
              type="date"
              id="date"
              name="date"
              className={`form-control lato${errors.date ? ' is-invalid' : ''}`}
              placeholder="Preferred Date"
              min={new Date().toISOString().split('T')[0]}
              value={form.date}
              onChange={handleChange}
            />
            <label htmlFor="date" className="lato">Preferred Date *</label>
            {errors.date && <div className="invalid-feedback">{errors.date}</div>}
          </div>
        </div>

        {/* Preferred Time */}
        <div className="col-md-3">
          <div className="form-floating">
            <select
              id="time"
              name="time"
              className={`form-select lato${errors.time ? ' is-invalid' : ''}`}
              value={form.time}
              onChange={handleChange}
            >
              <option value="">-- Select Time --</option>
              {timeSlots.map((slot) => (
                <option key={slot} value={slot}>{slot}</option>
              ))}
            </select>
            <label htmlFor="time" className="lato">Preferred Time *</label>
            {errors.time && <div className="invalid-feedback">{errors.time}</div>}
          </div>
        </div>

        {/* Message */}
        <div className="col-12">
          <div className="form-floating">
            <textarea
              id="message"
              name="message"
              className="form-control lato"
              placeholder="Additional notes (optional)"
              style={{ height: '120px' }}
              value={form.message}
              onChange={handleChange}
            />
            <label htmlFor="message" className="lato">Additional Notes (optional)</label>
          </div>
        </div>

        {/* Submit */}
        <div className="col-12 text-center">
          <button
            type="submit"
            className="btn btn-lg bg-color text-white border-0 merriweather px-8"
          >
            <i className="uil uil-whatsapp me-2" />
            Book via WhatsApp
          </button>
          <p className="lato mt-3 mb-0" style={{ color: '#777', fontSize: '0.9rem' }}>
            Your booking details will be sent directly to{' '}
            <strong>+92 311 2663707</strong> via WhatsApp.
          </p>
        </div>
      </div>
    </form>
  );
};

export default BookingForm;
