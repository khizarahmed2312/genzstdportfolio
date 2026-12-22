import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Instagram,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  Loader2,
} from 'lucide-react';
import { BRAND, SERVICES_ITEMS } from '../data/agencyData';
import { validateEnquiry, submitEnquiry } from '../services/enquiryService';
import { BrandEyebrow, SparkleIcon, FacebookIcon } from './BrandMark';
import InstagramConnect from './InstagramConnect';
import { VIEWPORT_ONCE } from '../utils/motionVariants';

const SERVICE_OPTIONS = [
  ...SERVICES_ITEMS.map((s) => s.title),
  'Complete Brand & Digital Package',
  'Other Digital Solution',
];

export default function ContactSection({ preselectedService }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    businessName: '',
    service: preselectedService || 'Web Development',
    details: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverError, setServerError] = useState('');
  const [submissionResult, setSubmissionResult] = useState(null);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const validationErrors = validateEnquiry(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');
    try {
      const result = await submitEnquiry(form);
      setSubmissionResult(result);
      setStatus('success');
      setForm({
        name: '',
        email: '',
        businessName: '',
        service: 'Web Development',
        details: '',
      });
    } catch (err) {
      setStatus('error');
      setServerError(
        err?.message ||
          'Something went wrong while sending your enquiry. Please email us directly or reach out via Instagram or Facebook.'
      );
    }
  };

  const getSuccessCopy = (result) => {
    switch (result.mode) {
      case 'remote_email':
        return `Thank you! Your enquiry has been emailed to ${BRAND.email} via ${result.provider}. We will reply shortly.`;
      case 'formsubmit_email':
        return `Your enquiry has been dispatched to ${BRAND.email}. (If this is your first submission from a new domain, check ${BRAND.email} once to confirm FormSubmit activation.)`;
      case 'server_saved_no_smtp':
        return `Your enquiry was saved on the server. Add your Gmail App Password in .env for automatic SMTP delivery, or send immediately via Email below.`;
      default:
        return `Your enquiry is validated and ready. Use the direct button below to send it straight to ${BRAND.email}.`;
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28 border-t border-[#120D2B]/10 text-[#120D2B]"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          {/* Left Column: Direct Contact Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <BrandEyebrow primary="CONTACT" accent="GENZ STUDIO" />

              <h2 className="mt-4 font-wordmark text-3xl sm:text-4xl lg:text-[2.55rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#120D2B]">
                Let&apos;s Build Your Next{' '}
                <span className="text-brand-gradient">Digital Experience</span>
              </h2>

              <p className="mt-4 text-[15px] font-normal leading-[1.7] text-[#595373]">
                Share your project brief using the enquiry form or reach out directly via
                email, Instagram, or Facebook.
              </p>
            </div>

            {/* Obsidian Contact Card */}
            <div className="overflow-hidden rounded-[1.5rem] rounded-bl-lg border border-[#120D2B]/12 bg-[#120D2B] text-white shadow-editorial">
              <div className="divide-y divide-white/10">
                <a
                  href={BRAND.emailLink}
                  className="group flex items-center gap-4 p-4 sm:px-5 transition-colors hover:bg-[#1A1338]"
                >
                  <span className="logo-shape flex h-10 w-10 shrink-0 items-center justify-center bg-[#0B081C] text-[#C8FF3C]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#C8FF3C]">
                      Email
                    </p>
                    <p className="truncate text-sm sm:text-[15px] font-medium text-white">
                      {BRAND.email}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/50 group-hover:text-[#C8FF3C]" />
                </a>

                <a
                  href={BRAND.instagramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-4 sm:px-5 transition-colors hover:bg-[#1A1338]"
                >
                  <span className="logo-shape flex h-10 w-10 shrink-0 items-center justify-center bg-[#0B081C] text-[#FF68B6]">
                    <Instagram className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#FF68B6]">
                      Instagram
                    </p>
                    <p className="text-sm sm:text-[15px] font-medium text-white">
                      {BRAND.instagramHandle}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/50 group-hover:text-[#FF68B6]" />
                </a>

                <a
                  href={BRAND.facebookLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-4 sm:px-5 transition-colors hover:bg-[#1A1338]"
                >
                  <span className="logo-shape flex h-10 w-10 shrink-0 items-center justify-center bg-[#0B081C] text-[#A977FF]">
                    <FacebookIcon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#A977FF]">
                      Facebook Page
                    </p>
                    <p className="text-sm sm:text-[15px] font-medium text-white">
                      {BRAND.facebookLabel}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/50 group-hover:text-[#A977FF]" />
                </a>

                <div className="flex items-center gap-4 p-4 sm:px-5">
                  <span className="logo-shape flex h-10 w-10 shrink-0 items-center justify-center bg-[#0B081C] text-[#C8C2DE]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#C8C2DE]">
                      Business Location
                    </p>
                    <p className="text-sm sm:text-[15px] font-medium text-white">
                      Online Agency &mdash; Remote Worldwide
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={BRAND.emailLink}
              className="group inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-[#120D2B] pl-6 pr-2 py-2 text-sm font-semibold text-white shadow-card transition-all duration-300 hover:shadow-glow"
            >
              <Mail className="h-4 w-4 text-[#C8FF3C]" />
              <span>Email Us Directly</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C8FF3C] text-[#120D2B] transition-transform group-hover:rotate-12">
                <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
              </span>
            </a>
          </motion.div>

          {/* Right Column: Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="overflow-hidden rounded-[1.75rem] border border-[#120D2B]/10 bg-[#FAFAFF] shadow-editorial">
              <div className="p-6 sm:p-8 lg:p-9">
                <div className="flex items-center justify-between border-b border-[#120D2B]/10 pb-5">
                  <div>
                    <h3 className="font-wordmark text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#120D2B]">
                      Project Enquiry
                    </h3>
                    <p className="mt-1 text-sm text-[#595373]">
                      Tell us about your project. Enquiries deliver directly to{' '}
                      <span className="font-semibold text-[#120D2B]">{BRAND.email}</span>.
                    </p>
                  </div>
                  <SparkleIcon className="h-6 w-6 text-[#7E3DF0] shrink-0" />
                </div>

                {status === 'success' && submissionResult ? (
                  <div className="mt-6 rounded-2xl border border-[#7E3DF0]/30 bg-white p-5 sm:p-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#7E3DF0] mt-0.5" />
                      <div>
                        <h4 className="font-wordmark text-lg font-bold text-[#120D2B]">
                          Enquiry Sent
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#595373]">
                          {getSuccessCopy(submissionResult)}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2.5">
                          <a
                            href={submissionResult.links.mailtoUrl}
                            className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#120D2B]/20 bg-white px-5 py-2 text-xs sm:text-sm font-semibold text-[#120D2B] hover:bg-[#120D2B] hover:text-white transition-colors"
                          >
                            <Mail className="h-4 w-4" />
                            <span>Open in Email App</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => {
                              setStatus('idle');
                              setSubmissionResult(null);
                            }}
                            className="inline-flex min-h-[40px] items-center rounded-full px-4 py-2 text-xs font-medium text-[#595373] hover:text-[#120D2B]"
                          >
                            New Enquiry
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                    {status === 'error' && serverError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-xl border border-[#ED3D9C]/40 bg-[#ED3D9C]/10 p-4 text-sm text-[#120D2B]"
                      >
                        <AlertCircle className="h-5 w-5 shrink-0 text-[#ED3D9C]" />
                        <span>{serverError}</span>
                      </div>
                    )}

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="enquiry-name"
                          className="block text-[13px] font-semibold text-[#120D2B]"
                        >
                          Your Name <span className="text-[#ED3D9C]">*</span>
                        </label>
                        <input
                          id="enquiry-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Full name"
                          aria-invalid={Boolean(errors.name)}
                          className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#120D2B] placeholder-[#595373]/55 transition-colors focus:outline-none ${
                            errors.name
                              ? 'border-[#ED3D9C] focus:border-[#ED3D9C]'
                              : 'border-[#120D2B]/15 focus:border-[#7E3DF0]'
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs font-medium text-[#C81D77]">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-email"
                          className="block text-[13px] font-semibold text-[#120D2B]"
                        >
                          Email Address <span className="text-[#ED3D9C]">*</span>
                        </label>
                        <input
                          id="enquiry-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="you@company.com"
                          aria-invalid={Boolean(errors.email)}
                          className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#120D2B] placeholder-[#595373]/55 transition-colors focus:outline-none ${
                            errors.email
                              ? 'border-[#ED3D9C] focus:border-[#ED3D9C]'
                              : 'border-[#120D2B]/15 focus:border-[#7E3DF0]'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs font-medium text-[#C81D77]">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="enquiry-business"
                          className="block text-[13px] font-semibold text-[#120D2B]"
                        >
                          Business Name{' '}
                          <span className="font-normal text-[#595373]">(optional)</span>
                        </label>
                        <input
                          id="enquiry-business"
                          name="businessName"
                          type="text"
                          autoComplete="organization"
                          value={form.businessName}
                          onChange={handleChange}
                          placeholder="Company or brand"
                          className="mt-1.5 w-full rounded-xl border border-[#120D2B]/15 bg-white px-4 py-3 text-sm text-[#120D2B] placeholder-[#595373]/55 transition-colors focus:border-[#7E3DF0] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-service"
                          className="block text-[13px] font-semibold text-[#120D2B]"
                        >
                          Service Needed <span className="text-[#ED3D9C]">*</span>
                        </label>
                        <select
                          id="enquiry-service"
                          name="service"
                          value={form.service}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.service)}
                          className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#120D2B] transition-colors focus:outline-none ${
                            errors.service
                              ? 'border-[#ED3D9C] focus:border-[#ED3D9C]'
                              : 'border-[#120D2B]/15 focus:border-[#7E3DF0]'
                          }`}
                        >
                          {SERVICE_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        {errors.service && (
                          <p className="mt-1.5 text-xs font-medium text-[#C81D77]">
                            {errors.service}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-details"
                        className="block text-[13px] font-semibold text-[#120D2B]"
                      >
                        Project Details <span className="text-[#ED3D9C]">*</span>
                      </label>
                      <textarea
                        id="enquiry-details"
                        name="details"
                        rows={4}
                        value={form.details}
                        onChange={handleChange}
                        placeholder="Briefly describe your goals, scope, and timeline..."
                        aria-invalid={Boolean(errors.details)}
                        className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#120D2B] placeholder-[#595373]/55 transition-colors focus:outline-none resize-y ${
                          errors.details
                            ? 'border-[#ED3D9C] focus:border-[#ED3D9C]'
                            : 'border-[#120D2B]/15 focus:border-[#7E3DF0]'
                        }`}
                      />
                      {errors.details && (
                        <p className="mt-1.5 text-xs font-medium text-[#C81D77]">
                          {errors.details}
                        </p>
                      )}
                    </div>

                    <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <p className="text-xs text-[#595373]">
                        Prefer direct email?{' '}
                        <a
                          href={BRAND.emailLink}
                          className="font-semibold text-[#7E3DF0] underline-offset-2 hover:underline"
                        >
                          {BRAND.email}
                        </a>
                        .
                      </p>
                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="group inline-flex min-h-[50px] items-center justify-center gap-3 rounded-full bg-[#120D2B] pl-6 pr-2 py-2 text-sm font-semibold text-white shadow-card transition-all duration-300 hover:shadow-glow disabled:opacity-60"
                      >
                        {status === 'submitting' ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin text-[#C8FF3C]" />
                            <span className="pr-3">Sending...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit Enquiry</span>
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C8FF3C] text-[#120D2B] transition-transform group-hover:rotate-12">
                              <Send className="h-3.5 w-3.5 stroke-[2.5]" />
                            </span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Live Instagram Posts Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.5 }}
          className="mt-14"
        >
          <InstagramConnect />
        </motion.div>
      </div>
    </section>
  );
}
