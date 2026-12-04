'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Phone, MessageCircle, Mail, RotateCcw, Lock } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { AdmissionFormValues } from '@/types';

export const AdmissionForm: React.FC = () => {
  const { t, isSinhala } = useLanguage();
  const f = t.admissionsPage.formFields;

  const currentYear = new Date().getFullYear();
  const yearOptions = [currentYear.toString(), (currentYear + 1).toString(), (currentYear + 2).toString()];

  const [values, setValues] = useState<AdmissionFormValues>({
    parentName: '',
    contactNumber: '',
    email: '',
    childName: '',
    childAge: '',
    desiredYear: yearOptions[0],
    preferredContact: 'phone',
    message: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof AdmissionFormValues, string>>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionId, setSubmissionId] = useState<string>('');

  const validate = () => {
    const newErrors: Partial<Record<keyof AdmissionFormValues, string>> = {};

    if (!values.parentName.trim()) {
      newErrors.parentName = isSinhala
        ? 'දෙමාපිය / භාරකරුගේ නම ඇතුළත් කිරීම අනිවාර්යයි.'
        : 'Parent or guardian name is required.';
    }

    if (!values.contactNumber.trim()) {
      newErrors.contactNumber = isSinhala
        ? 'සම්බන්ධතා දුරකථන අංකය ඇතුළත් කිරීම අනිවාර්යයි.'
        : 'Contact phone number is required.';
    } else {
      const cleanPhone = values.contactNumber.replace(/[\s-]/g, '');
      if (cleanPhone.length < 9 || cleanPhone.length > 15) {
        newErrors.contactNumber = isSinhala
          ? 'වලංගු දුරකථන අංකයක් ඇතුළත් කරන්න (උදා: 071 960 6126).'
          : 'Please enter a valid phone number (e.g. 071 960 6126).';
      }
    }

    if (values.email && values.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(values.email.trim())) {
        newErrors.email = isSinhala
          ? 'වලංගු විද්‍යුත් තැපැල් ලිපිනයක් ඇතුළත් කරන්න.'
          : 'Please enter a valid email address.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSubmissionId(data.referenceId || `ENQ-${Date.now().toString().slice(-6)}`);
        try {
          const stored = JSON.parse(localStorage.getItem('little_flowers_enquiries') || '[]');
          stored.push({
            id: data.referenceId,
            ...values,
            submittedAt: new Date().toISOString(),
          });
          localStorage.setItem('little_flowers_enquiries', JSON.stringify(stored));
        } catch {
          // Local storage silent fallback
        }
        setIsSubmitted(true);
      } else {
        if (res.status === 429) {
          setServerError(
            isSinhala
              ? 'ඉල්ලීම් සංඛ්‍යාව අධිකයි. කරුණාකර සුළු මොහොතකින් නැවත උත්සාහ කරන්න.'
              : 'Too many requests. Please wait a moment before submitting again.'
          );
        } else {
          setServerError(data.error || 'Submission failed. Please try again.');
        }
      }
    } catch {
      const fallbackId = `ENQ-${Date.now().toString().slice(-6)}`;
      setSubmissionId(fallbackId);
      try {
        const stored = JSON.parse(localStorage.getItem('little_flowers_enquiries') || '[]');
        stored.push({
          id: fallbackId,
          ...values,
          submittedAt: new Date().toISOString(),
        });
        localStorage.setItem('little_flowers_enquiries', JSON.stringify(stored));
      } catch {
        // ignore
      }
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setValues({
      parentName: '',
      contactNumber: '',
      email: '',
      childName: '',
      childAge: '',
      desiredYear: yearOptions[0],
      preferredContact: 'phone',
      message: '',
    });
    setErrors({});
    setServerError(null);
    setIsSubmitted(false);
  };

  const inputBaseClass =
    'w-full px-4 py-3 rounded-2xl border text-sm font-body bg-surface-elevated text-fg placeholder:text-fg-muted focus:bg-surface focus:outline-none focus:ring-2 focus:ring-brand-accent/60 transition-all';

  if (isSubmitted) {
    return (
      <div
        role="region"
        aria-live="polite"
        className="bg-surface rounded-4xl p-8 sm:p-10 border border-line shadow-xl text-center max-w-2xl mx-auto animate-in fade-in zoom-in-95 duration-300"
      >
        <div className="w-16 h-16 rounded-full bg-pastel-mint text-brand flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <span className="inline-block px-3 py-1 rounded-full bg-surface-elevated border border-line text-fg-muted text-xs font-mono font-bold mb-3">
          Reference: {submissionId}
        </span>

        <h3 className="text-2xl sm:text-3xl font-heading font-bold text-fg mb-4">
          {f.successTitle}
        </h3>

        <p className="text-fg-secondary font-body text-base leading-relaxed mb-6">
          {f.successMessage}
        </p>

        <div className="p-4 rounded-2xl bg-surface-elevated border border-line text-left text-xs sm:text-sm space-y-1.5 mb-8 text-fg-secondary">
          <div><strong className="text-fg">{isSinhala ? 'දෙමාපිය නම:' : 'Parent Name:'}</strong> {values.parentName}</div>
          <div><strong className="text-fg">{isSinhala ? 'දුරකථන අංකය:' : 'Contact:'}</strong> {values.contactNumber}</div>
          {values.childName && <div><strong className="text-fg">{isSinhala ? 'දරුවාගේ නම:' : 'Child:'}</strong> {values.childName}</div>}
          <div><strong className="text-fg">{isSinhala ? 'වසර:' : 'Admission Year:'}</strong> {values.desiredYear}</div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={`https://wa.me/94719606126?text=${encodeURIComponent(
              `Hello Little Flowers Preschool, I just submitted enquiry ${submissionId} for ${values.parentName} (Child: ${values.childName || 'Not specified'}).`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-heading font-bold text-sm shadow-md transition-all transform hover:scale-105 active:scale-95 min-h-[44px]"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{isSinhala ? 'WhatsApp ඔස්සේ තහවුරු කරන්න' : 'Confirm via WhatsApp'}</span>
          </a>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-surface-elevated text-fg hover:bg-canvas-alt font-heading font-bold text-sm border border-line transition-colors min-h-[44px]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{f.submitAnother}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-surface rounded-4xl p-6 sm:p-10 border border-line shadow-xl max-w-2xl mx-auto transition-colors"
      aria-label={isSinhala ? 'පෙරපාසල් ඇතුළත් කිරීම් අයදුම්පත' : 'Preschool Admission Enquiry Form'}
    >
      {serverError && (
        <div
          role="alert"
          className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-400/50 text-red-600 dark:text-red-300 text-sm flex items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="space-y-6">
        <div>
          <label htmlFor="adm-parent-name" className="block text-sm font-heading font-bold text-fg mb-2">
            {f.parentName} <span className="text-brand-cta">*</span>
          </label>
          <input
            id="adm-parent-name"
            name="parentName"
            type="text"
            required
            autoComplete="name"
            value={values.parentName}
            onChange={(e) => setValues({ ...values, parentName: e.target.value })}
            placeholder={f.parentNamePlaceholder}
            aria-invalid={!!errors.parentName}
            aria-describedby={errors.parentName ? 'parent-name-error' : undefined}
            className={`${inputBaseClass} ${
              errors.parentName ? 'border-red-500/80' : 'border-line'
            }`}
          />
          {errors.parentName && (
            <p id="parent-name-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400 flex items-center gap-1 font-medium">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.parentName}</span>
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label htmlFor="adm-contact-number" className="block text-sm font-heading font-bold text-fg mb-2">
              {f.contactNumber} <span className="text-brand-cta">*</span>
            </label>
            <input
              id="adm-contact-number"
              name="contactNumber"
              type="tel"
              required
              autoComplete="tel"
              value={values.contactNumber}
              onChange={(e) => setValues({ ...values, contactNumber: e.target.value })}
              placeholder={f.contactNumberPlaceholder}
              aria-invalid={!!errors.contactNumber}
              aria-describedby={errors.contactNumber ? 'contact-number-error' : undefined}
              className={`${inputBaseClass} ${
                errors.contactNumber ? 'border-red-500/80' : 'border-line'
              }`}
            />
            {errors.contactNumber && (
              <p id="contact-number-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.contactNumber}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="adm-email" className="block text-sm font-heading font-bold text-fg mb-2">
              {f.email}
            </label>
            <input
              id="adm-email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(e) => setValues({ ...values, email: e.target.value })}
              placeholder={f.emailPlaceholder}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
              className={`${inputBaseClass} ${
                errors.email ? 'border-red-500/80' : 'border-line'
              }`}
            />
            {errors.email && (
              <p id="email-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label htmlFor="adm-child-name" className="block text-sm font-heading font-bold text-fg mb-2">
              {f.childName}
            </label>
            <input
              id="adm-child-name"
              name="childName"
              type="text"
              value={values.childName}
              onChange={(e) => setValues({ ...values, childName: e.target.value })}
              placeholder={f.childNamePlaceholder}
              className={`${inputBaseClass} border-line`}
            />
          </div>

          <div>
            <label htmlFor="adm-child-age" className="block text-sm font-heading font-bold text-fg mb-2">
              {f.childAge}
            </label>
            <input
              id="adm-child-age"
              name="childAge"
              type="text"
              value={values.childAge}
              onChange={(e) => setValues({ ...values, childAge: e.target.value })}
              placeholder={f.childAgePlaceholder}
              className={`${inputBaseClass} border-line`}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label htmlFor="adm-desired-year" className="block text-sm font-heading font-bold text-fg mb-2">
              {f.desiredYear}
            </label>
            <select
              id="adm-desired-year"
              name="desiredYear"
              value={values.desiredYear}
              onChange={(e) => setValues({ ...values, desiredYear: e.target.value })}
              className={`${inputBaseClass} border-line font-heading font-semibold`}
            >
              {yearOptions.map((yr) => (
                <option key={yr} value={yr}>
                  {yr} {isSinhala ? 'වසර' : 'Academic Year'}
                </option>
              ))}
            </select>
          </div>

          <div>
            <fieldset>
              <legend className="block text-sm font-heading font-bold text-fg mb-2">
                {f.preferredContact}
              </legend>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setValues({ ...values, preferredContact: 'phone' })}
                  className={`py-2.5 px-2 rounded-xl text-xs font-heading font-bold flex flex-col items-center justify-center gap-1 border transition-all min-h-[44px] ${
                    values.preferredContact === 'phone'
                      ? 'bg-brand-cta text-white border-brand-cta shadow-sm'
                      : 'bg-surface-elevated text-fg-secondary border-line hover:bg-canvas-alt'
                  }`}
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{isSinhala ? 'ඇමතුම්' : 'Phone'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setValues({ ...values, preferredContact: 'whatsapp' })}
                  className={`py-2.5 px-2 rounded-xl text-xs font-heading font-bold flex flex-col items-center justify-center gap-1 border transition-all min-h-[44px] ${
                    values.preferredContact === 'whatsapp'
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                      : 'bg-surface-elevated text-fg-secondary border-line hover:bg-canvas-alt'
                  }`}
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={() => setValues({ ...values, preferredContact: 'email' })}
                  className={`py-2.5 px-2 rounded-xl text-xs font-heading font-bold flex flex-col items-center justify-center gap-1 border transition-all min-h-[44px] ${
                    values.preferredContact === 'email'
                      ? 'bg-brand-cta text-white border-brand-cta shadow-sm'
                      : 'bg-surface-elevated text-fg-secondary border-line hover:bg-canvas-alt'
                  }`}
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email</span>
                </button>
              </div>
            </fieldset>
          </div>
        </div>

        <div>
          <label htmlFor="adm-message" className="block text-sm font-heading font-bold text-fg mb-2">
            {f.message}
          </label>
          <textarea
            id="adm-message"
            name="message"
            rows={3}
            value={values.message}
            onChange={(e) => setValues({ ...values, message: e.target.value })}
            placeholder={f.messagePlaceholder}
            className={`${inputBaseClass} border-line resize-none`}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 rounded-full bg-brand-cta hover:bg-brand-cta-hover text-white font-heading font-bold text-base shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed min-h-[48px] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
        >
          {isSubmitting ? (
            <span>{f.submitting}</span>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>{f.submitBtn}</span>
            </>
          )}
        </button>

        <p className="text-[11px] text-fg-muted text-center font-body inline-flex items-center justify-center gap-1.5 w-full">
          <Lock className="w-3.5 h-3.5 shrink-0" />
          <span>
            {isSinhala
              ? 'ඔබගේ තොරතුරු රහසිගතව තබාගන්නා අතර, පෙරපාසල් ඇතුළත් කිරීම් කටයුතු සඳහා පමණක් භාවිතා කෙරේ.'
              : 'Your information is safely handled and used solely for Little Flowers preschool enrolment communication.'}
          </span>
        </p>
      </div>
    </form>
  );
};
