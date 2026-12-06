import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MessageCircle,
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
          'Something went wrong while sending your enquiry. Please contact us via WhatsApp or email directly.'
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
        return `Your enquiry was saved on the server. Add your Gmail App Password in .env for automatic SMTP delivery, or send immediately via WhatsApp or Email below.`;
      default:
        return `Your enquiry is validated and ready. Use one of the direct buttons below to send it straight to ${BRAND.email} or WhatsApp.`;
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#FDFBF3] py-20 sm:py-24 lg:py-28 border-t border-[#1D2D3D]/10 text-[#1D2D3D]"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          {/* Left Column: Direct Contact Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <BrandEyebrow primary="09 • CONTACT" accent="GENZ STUDIO" />

              <h2 className="mt-4 font-wordmark text-3xl sm:text-4xl lg:text-[2.55rem] font-bold leading-[1.13] tracking-[-0.028em] text-[#1D2D3D]">
                Let&apos;s Build Your Next{' '}
                <span className="text-brand-gradient">Digital Experience</span>
              </h2>

              <p className="mt-4 text-[15px] font-normal leading-[1.7] text-[#4D5E72]">
                Share your project brief using the enquiry form or reach out directly via
                WhatsApp, email, Instagram, or Facebook.
              </p>
            </div>

            {/* Logo-Navy Contact Card */}
            <div className="overflow-hidden rounded-2xl border border-[#1D2D3D]/15 bg-[#1D2D3D] text-[#F8F5E6] shadow-editorial">
              <div className="divide-y divide-[#F8F5E6]/10">
                <a
                  href={BRAND.emailLink}
                  className="group flex items-center gap-4 p-4 sm:px-5 transition-colors hover:bg-[#152230]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#152230] text-[#00E4F1]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#00E4F1]">
                      Email
                    </p>
                    <p className="truncate text-sm sm:text-[15px] font-medium text-[#F8F5E6]">
                      {BRAND.email}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#F8F5E6]/50 group-hover:text-[#12FBDD]" />
                </a>

                <a
                  href={BRAND.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-4 sm:px-5 transition-colors hover:bg-[#152230]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#152230] text-[#12FBDD]">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#12FBDD]">
                      WhatsApp
                    </p>
                    <p className="tabular-nums text-sm sm:text-[15px] font-medium text-[#F8F5E6]">
                      {BRAND.whatsappDisplay}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#F8F5E6]/50 group-hover:text-[#12FBDD]" />
                </a>

                <a
                  href={BRAND.instagramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-4 sm:px-5 transition-colors hover:bg-[#152230]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#152230] text-[#FFB4DF]">
                    <Instagram className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFB4DF]">
                      Instagram
                    </p>
                    <p className="text-sm sm:text-[15px] font-medium text-[#F8F5E6]">
                      {BRAND.instagramHandle}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#F8F5E6]/50 group-hover:text-[#FFB4DF]" />
                </a>

                <a
                  href={BRAND.facebookLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-4 sm:px-5 transition-colors hover:bg-[#152230]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#152230] text-[#00A8FF]">
                    <FacebookIcon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#00A8FF]">
                      Facebook Page
                    </p>
                    <p className="text-sm sm:text-[15px] font-medium text-[#F8F5E6]">
                      {BRAND.facebookLabel}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#F8F5E6]/50 group-hover:text-[#00E4F1]" />
                </a>

                <div className="flex items-center gap-4 p-4 sm:px-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#152230] text-[#D6B4E8]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#D6B4E8]">
                      Business Location
                    </p>
                    <p className="text-sm sm:text-[15px] font-medium text-[#F8F5E6]">
                      Online Agency &mdash; Remote Worldwide
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={BRAND.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-[#1D2D3D] pl-6 pr-2.5 py-2 text-sm font-semibold text-[#F8F5E6] shadow-card transition-all duration-300 hover:shadow-glow"
            >
              <MessageCircle className="h-4 w-4 text-[#12FBDD]" />
              <span>Chat Directly on WhatsApp</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-logo-gradient text-[#1D2D3D]">
                <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
              </span>
            </a>
          </motion.div>

          {/* Right Column: Cream Enquiry Form + Instagram Connect */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="overflow-hidden rounded-2xl border border-[#1D2D3D]/12 bg-white shadow-editorial">
              <div className="p-6 sm:p-8 lg:p-9">
                <div className="flex items-center justify-between border-b border-[#1D2D3D]/12 pb-5">
                  <div>
                    <h3 className="font-wordmark text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#1D2D3D]">
                      Project Enquiry
                    </h3>
                    <p className="mt-1 text-sm text-[#4D5E72]">
                      Tell us about your project. Enquiries deliver directly to{' '}
                      <span className="font-semibold text-[#1D2D3D]">{BRAND.email}</span>.
                    </p>
                  </div>
                  <SparkleIcon className="h-6 w-6 text-[#1D2D3D] shrink-0" />
                </div>

                {status === 'success' && submissionResult ? (
                  <div className="mt-6 rounded-xl border border-[#0263FF]/30 bg-[#FDFBF3] p-5 sm:p-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0263FF] mt-0.5" />
                      <div>
                        <h4 className="font-wordmark text-lg font-semibold text-[#1D2D3D]">
                          Enquiry Sent
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#4D5E72]">
                          {getSuccessCopy(submissionResult)}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2.5">
                          <a
                            href={submissionResult.links.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#1D2D3D] px-5 py-2 text-xs sm:text-sm font-semibold text-[#F8F5E6] hover:bg-brand-gradient"
                          >
                            <MessageCircle className="h-4 w-4 text-[#12FBDD]" />
                            <span>Send Copy via WhatsApp</span>
                          </a>
                          <a
                            href={submissionResult.links.mailtoUrl}
                            className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#1D2D3D]/25 bg-white px-5 py-2 text-xs sm:text-sm font-semibold text-[#1D2D3D] hover:bg-[#1D2D3D] hover:text-[#F8F5E6] transition-colors"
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
                            className="inline-flex min-h-[40px] items-center rounded-full px-4 py-2 text-xs font-medium text-[#4D5E72] hover:text-[#1D2D3D]"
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
                        className="flex items-start gap-2.5 rounded-xl border border-[#C81D77]/35 bg-[#C81D77]/10 p-4 text-sm text-[#1D2D3D]"
                      >
                        <AlertCircle className="h-5 w-5 shrink-0 text-[#C81D77]" />
                        <span>{serverError}</span>
                      </div>
                    )}

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="enquiry-name"
                          className="block text-[13px] font-medium text-[#1D2D3D]"
                        >
                          Your Name <span className="text-[#C81D77]">*</span>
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
                          className={`mt-1.5 w-full rounded-xl border bg-[#FDFBF3] px-4 py-3 text-sm text-[#1D2D3D] placeholder-[#4D5E72]/55 transition-colors focus:bg-white focus:outline-none ${
                            errors.name
                              ? 'border-[#C81D77] focus:border-[#C81D77]'
                              : 'border-[#1D2D3D]/18 focus:border-[#0263FF]'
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
                          className="block text-[13px] font-medium text-[#1D2D3D]"
                        >
                          Email Address <span className="text-[#C81D77]">*</span>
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
                          className={`mt-1.5 w-full rounded-xl border bg-[#FDFBF3] px-4 py-3 text-sm text-[#1D2D3D] placeholder-[#4D5E72]/55 transition-colors focus:bg-white focus:outline-none ${
                            errors.email
                              ? 'border-[#C81D77] focus:border-[#C81D77]'
                              : 'border-[#1D2D3D]/18 focus:border-[#0263FF]'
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
                          className="block text-[13px] font-medium text-[#1D2D3D]"
                        >
                          Business Name{' '}
                          <span className="font-normal text-[#4D5E72]">(optional)</span>
                        </label>
                        <input
                          id="enquiry-business"
                          name="businessName"
                          type="text"
                          autoComplete="organization"
                          value={form.businessName}
                          onChange={handleChange}
                          placeholder="Company or brand"
                          className="mt-1.5 w-full rounded-xl border border-[#1D2D3D]/18 bg-[#FDFBF3] px-4 py-3 text-sm text-[#1D2D3D] placeholder-[#4D5E72]/55 transition-colors focus:border-[#0263FF] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-service"
                          className="block text-[13px] font-medium text-[#1D2D3D]"
                        >
                          Service Needed <span className="text-[#C81D77]">*</span>
                        </label>
                        <select
                          id="enquiry-service"
                          name="service"
                          value={form.service}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.service)}
                          className={`mt-1.5 w-full rounded-xl border bg-[#FDFBF3] px-4 py-3 text-sm text-[#1D2D3D] transition-colors focus:bg-white focus:outline-none ${
                            errors.service
                              ? 'border-[#C81D77] focus:border-[#C81D77]'
                              : 'border-[#1D2D3D]/18 focus:border-[#0263FF]'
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
                        className="block text-[13px] font-medium text-[#1D2D3D]"
                      >
                        Project Details <span className="text-[#C81D77]">*</span>
                      </label>
                      <textarea
                        id="enquiry-details"
                        name="details"
                        rows={4}
                        value={form.details}
                        onChange={handleChange}
                        placeholder="Briefly describe your goals, scope, and timeline..."
                        aria-invalid={Boolean(errors.details)}
                        className={`mt-1.5 w-full rounded-xl border bg-[#FDFBF3] px-4 py-3 text-sm text-[#1D2D3D] placeholder-[#4D5E72]/55 transition-colors focus:bg-white focus:outline-none resize-y ${
                          errors.details
                            ? 'border-[#C81D77] focus:border-[#C81D77]'
                            : 'border-[#1D2D3D]/18 focus:border-[#0263FF]'
                        }`}
                      />
                      {errors.details && (
                        <p className="mt-1.5 text-xs font-medium text-[#C81D77]">
                          {errors.details}
                        </p>
                      )}
                    </div>

                    <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <p className="text-xs text-[#4D5E72]">
                        Prefer instant messaging?{' '}
                        <a
                          href={BRAND.whatsappLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#0263FF] underline-offset-2 hover:underline"
                        >
                          Message on WhatsApp
                        </a>
                        .
                      </p>
                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="group inline-flex min-h-[48px] items-center justify-center gap-3 rounded-full bg-[#1D2D3D] pl-6 pr-2.5 py-2 text-sm font-semibold text-[#F8F5E6] shadow-card transition-all duration-300 hover:shadow-glow disabled:opacity-60"
                      >
                        {status === 'submitting' ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin text-[#12FBDD]" />
                            <span className="pr-3">Sending...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit Enquiry</span>
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-logo-gradient text-[#1D2D3D]">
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

            <InstagramConnect />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
