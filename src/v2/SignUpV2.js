import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Page, PageHeader } from './Layout';
import './pages.css';

// Same Google Apps Script endpoint as the original sign-up page.
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxuqDMgKLu81ntOLwXIyYE3JqSteCu5tEf6eLhIZv_hgnJu8VfQvsWvFjyc5Fj8U5hI/exec';

export default function SignUpV2() {
  const [formData, setFormData] = useState({ name: '', numberOfGuests: 1, email: '', photoConsent: false });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (formData.numberOfGuests < 1) newErrors.numberOfGuests = 'Number of guests must be at least 1';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      // no-cors: Google Apps Script sends no CORS headers, so the reply can't be read.
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          numberOfGuests: formData.numberOfGuests,
          email: formData.email,
          photoConsent: formData.photoConsent ? 'Yes' : 'No',
          timestamp: new Date().toISOString(),
        }),
      });
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSubmitted(true);
    } catch (error) {
      setSubmitError('Failed to submit RSVP. Please check your connection and try again, or contact us directly.');
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <Page>
        <PageHeader tag="rsvp received" title="thank you for rsvping!">
          We've received your RSVP for the Annual Celebration. We look forward to seeing you on
          Sunday, December 7th from 3-5:30 PM!
        </PageHeader>
        <div className="hv2-wrap hv2-block">
          <Link className="hv2-btn" to="/">return to home</Link>
        </div>
      </Page>
    );
  }

  return (
    <Page>
      <PageHeader tag="sunday, december 7th · 3:00 pm – 5:30 pm" title="rsvp to annual celebration" />

      <section className="hv2-wrap hv2-block">
        <form className="hv2-form" onSubmit={handleSubmit} noValidate>
          <div className="hv2-field">
            <label htmlFor="name">Name of attendee *</label>
            <input
              type="text" id="name" name="name" autoComplete="name"
              value={formData.name} onChange={handleChange}
              aria-invalid={Boolean(errors.name)} placeholder="Enter your name"
            />
            {errors.name && <span className="hv2-error">{errors.name}</span>}
          </div>

          <div className="hv2-field">
            <label htmlFor="numberOfGuests">Number of attendees (including yourself) *</label>
            <input
              type="number" id="numberOfGuests" name="numberOfGuests" min="1"
              value={formData.numberOfGuests} onChange={handleChange}
              aria-invalid={Boolean(errors.numberOfGuests)}
            />
            {errors.numberOfGuests && <span className="hv2-error">{errors.numberOfGuests}</span>}
          </div>

          <div className="hv2-field">
            <label htmlFor="email">Email address *</label>
            <input
              type="email" id="email" name="email" autoComplete="email"
              value={formData.email} onChange={handleChange}
              aria-invalid={Boolean(errors.email)} placeholder="your.email@example.com"
            />
            {errors.email && <span className="hv2-error">{errors.email}</span>}
          </div>

          <label className="hv2-check">
            <input type="checkbox" name="photoConsent" checked={formData.photoConsent} onChange={handleChange} />
            <span>I consent to photos/videos being taken for social media</span>
          </label>

          {submitError && <p className="hv2-error" role="alert">{submitError}</p>}

          <button type="submit" className="hv2-btn hv2-btn-solid" disabled={isSubmitting}>
            {isSubmitting ? 'submitting...' : 'submit rsvp'}
          </button>
        </form>
      </section>
    </Page>
  );
}
