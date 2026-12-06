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
      className="relative overflow-hidden bg-[#121E2F] py-20 sm:py-24 lg:py-28 text-[#F8F5E6]"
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
              <p className="tabular-nums text-xs font-semibold uppercase tracking-[0.16em] text-[#00E4F1]">
                09 / Contact Us
              </p>

              <h2 className="mt-3 font-wordmark text-3xl sm:text-4xl lg:text-[2.55rem] font-bold leading-[1.13] tracking-[-0.028em] text-[#F8F5E6]">
                Let&apos;s Discuss Your Next Project
              </h2>

              <p className="mt-4 text-[15px] font-normal leading-[1.7] text-[#F8F5E6]/70">
                Share your project brief using the enquiry form or reach out directly via
                WhatsApp, email, or Instagram.
              </p>
            </div>

            {/* Clean Contact Channel Rows */}
            <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#0B1422] overflow-hidden">
              <a
                href={BRAND.emailLink}
                className="group flex items-center gap-4 p-4 sm:px-5 transition-colors hover:bg-[#152235]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#152235] text-[#00E4F1]">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#F8F5E6]/55">
                    Email
                  </p>
                  <p className="truncate text-sm sm:text-[15px] font-medium text-[#F8F5E6]">
                    {BRAND.email}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#F8F5E6]/45 group-hover:text-[#00E4F1]" />
              </a>

              <a
                href={BRAND.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-4 sm:px-5 transition-colors hover:bg-[#152235]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#152235] text-[#00E4F1]">
                  <MessageCircle className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#F8F5E6]/55">
                    WhatsApp
                  </p>
                  <p className="tabular-nums text-sm sm:text-[15px] font-medium text-[#F8F5E6]">
                    {BRAND.whatsappDisplay}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#F8F5E6]/45 group-hover:text-[#00E4F1]" />
              </a>

              <a
                href={BRAND.instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-4 sm:px-5 transition-colors hover:bg-[#152235]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#152235] text-[#FF8AD4]">
                  <Instagram className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#F8F5E6]/55">
                    Instagram
                  </p>
                  <p className="text-sm sm:text-[15px] font-medium text-[#F8F5E6]">
                    {BRAND.instagramHandle}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#F8F5E6]/45 group-hover:text-[#FF8AD4]" />
              </a>

              <div className="flex items-center gap-4 p-4 sm:px-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#152235] text-[#C8A2FF]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#F8F5E6]/55">
                    Location
                  </p>
                  <p className="text-sm sm:text-[15px] font-medium text-[#F8F5E6]">
                    Online Agency &mdash; Remote Worldwide
                  </p>
                </div>
              </div>
            </div>

            <a
              href={BRAND.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#F8F5E6] px-7 py-3.5 text-sm font-semibold text-[#121E2F] transition-colors hover:bg-[#00E4F1]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat Directly on WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" />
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
            <div className="rounded-2xl border border-white/10 bg-[#FDFBF3] p-6 sm:p-8 lg:p-9 text-[#162336] shadow-editorial">
              <div className="border-b border-[#162336]/10 pb-5">
                <h3 className="font-wordmark text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#162336]">
                  Project Enquiry
                </h3>
                <p className="mt-1 text-sm text-[#4A596D]">
                  Tell us about your project. Enquiries deliver directly to{' '}
                  <span className="font-medium text-[#162336]">{BRAND.email}</span>.
                </p>
              </div>

              {status === 'success' && submissionResult ? (
                <div className="mt-6 rounded-xl border border-[#0263FF]/25 bg-[#F8F5E6] p-5 sm:p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0263FF] mt-0.5" />
                    <div>
                      <h4 className="font-wordmark text-lg font-semibold text-[#162336]">
                        Enquiry Sent
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#4A596D]">
                        {getSuccessCopy(submissionResult)}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2.5">
                        <a
                          href={submissionResult.links.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#162336] px-5 py-2 text-xs sm:text-sm font-semibold text-[#F8F5E6] hover:bg-[#0263FF]"
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span>Send Copy via WhatsApp</span>
                        </a>
                        <a
                          href={submissionResult.links.mailtoUrl}
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#162336]/20 bg-[#FDFBF3] px-5 py-2 text-xs sm:text-sm font-semibold text-[#162336] hover:bg-[#162336] hover:text-[#F8F5E6] transition-colors"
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
                          className="inline-flex min-h-[40px] items-center rounded-full px-4 py-2 text-xs font-medium text-[#4A596D] hover:text-[#162336]"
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
                      className="flex items-start gap-2.5 rounded-xl border border-[#D11E7B]/35 bg-[#D11E7B]/10 p-4 text-sm text-[#162336]"
                    >
                      <AlertCircle className="h-5 w-5 shrink-0 text-[#D11E7B]" />
                      <span>{serverError}</span>
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-[13px] font-medium text-[#162336]"
                      >
                        Your Name <span className="text-[#D11E7B]">*</span>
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
                        className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#162336] placeholder-[#4A596D]/55 transition-colors focus:outline-none ${
                          errors.name
                            ? 'border-[#D11E7B] focus:border-[#D11E7B]'
                            : 'border-[#162336]/15 focus:border-[#0263FF]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-[#D11E7B]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block text-[13px] font-medium text-[#162336]"
                      >
                        Email Address <span className="text-[#D11E7B]">*</span>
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
                        className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#162336] placeholder-[#4A596D]/55 transition-colors focus:outline-none ${
                          errors.email
                            ? 'border-[#D11E7B] focus:border-[#D11E7B]'
                            : 'border-[#162336]/15 focus:border-[#0263FF]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-[#D11E7B]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-business"
                        className="block text-[13px] font-medium text-[#162336]"
                      >
                        Business Name{' '}
                        <span className="font-normal text-[#4A596D]">(optional)</span>
                      </label>
                      <input
                        id="enquiry-business"
                        name="businessName"
                        type="text"
                        autoComplete="organization"
                        value={form.businessName}
                        onChange={handleChange}
                        placeholder="Company or brand"
                        className="mt-1.5 w-full rounded-xl border border-[#162336]/15 bg-white px-4 py-3 text-sm text-[#162336] placeholder-[#4A596D]/55 transition-colors focus:border-[#0263FF] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-service"
                        className="block text-[13px] font-medium text-[#162336]"
                      >
                        Service Needed <span className="text-[#D11E7B]">*</span>
                      </label>
                      <select
                        id="enquiry-service"
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.service)}
                        className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#162336] transition-colors focus:outline-none ${
                          errors.service
                            ? 'border-[#D11E7B] focus:border-[#D11E7B]'
                            : 'border-[#162336]/15 focus:border-[#0263FF]'
                        }`}
                      >
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="mt-1.5 text-xs font-medium text-[#D11E7B]">
                          {errors.service}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-details"
                      className="block text-[13px] font-medium text-[#162336]"
                    >
                      Project Details <span className="text-[#D11E7B]">*</span>
                    </label>
                    <textarea
                      id="enquiry-details"
                      name="details"
                      rows={4}
                      value={form.details}
                      onChange={handleChange}
                      placeholder="Briefly describe your goals, scope, and timeline..."
                      aria-invalid={Boolean(errors.details)}
                      className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#162336] placeholder-[#4A596D]/55 transition-colors focus:outline-none resize-y ${
                        errors.details
                          ? 'border-[#D11E7B] focus:border-[#D11E7B]'
                          : 'border-[#162336]/15 focus:border-[#0263FF]'
                      }`}
                    />
                    {errors.details && (
                      <p className="mt-1.5 text-xs font-medium text-[#D11E7B]">
                        {errors.details}
                      </p>
                    )}
                  </div>

                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#4A596D]">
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
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#162336] px-7 py-3.5 text-sm font-semibold text-[#F8F5E6] transition-all duration-200 hover:bg-[#0263FF] hover:text-white disabled:opacity-60"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Enquiry</span>
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>

            <InstagramConnect />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
