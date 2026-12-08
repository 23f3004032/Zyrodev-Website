'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface BookMeetingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface MeetingForm {
  name: string;
  email: string;
  company: string;
  agenda: string;
}

const FALLBACK_TIMEZONES = [
  'Asia/Kolkata',
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'America/Toronto',
  'Europe/London',
  'Europe/Berlin',
  'Europe/Paris',
  'Asia/Dubai',
  'Asia/Singapore',
  'Asia/Tokyo',
  'Australia/Sydney',
  'Pacific/Auckland',
];

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/** Convert a wall-clock date/time in an IANA timezone to an exact UTC Date. */
function zonedWallTimeToUtcDate(
  year: number,
  monthZeroBased: number,
  day: number,
  hour24: number,
  minute: number,
  timeZone: string
): Date {
  let guess = Date.UTC(year, monthZeroBased, day, hour24, minute, 0);
  const targetMs = Date.UTC(year, monthZeroBased, day, hour24, minute, 0);

  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  for (let pass = 0; pass < 2; pass++) {
    const parts = fmt.formatToParts(new Date(guess));
    const get = (type: string) => Number(parts.find((p) => p.type === type)?.value || 0);
    const h = get('hour') === 24 ? 0 : get('hour');
    const actualMs = Date.UTC(get('year'), get('month') - 1, get('day'), h, get('minute'), 0);
    guess += targetMs - actualMs;
  }

  return new Date(guess);
}

function getTimezoneLabel(tz: string): string {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      timeZoneName: 'shortOffset',
    }).formatToParts(new Date());
    const offset = parts.find((p) => p.type === 'timeZoneName')?.value || '';
    return `${tz.replace(/_/g, ' ')} (${offset})`;
  } catch {
    return tz;
  }
}

export default function BookMeetingModal({ isOpen, onClose }: BookMeetingModalProps) {
  const [formData, setFormData] = useState<MeetingForm>({
    name: '',
    email: '',
    company: '',
    agenda: '',
  });

  const [clientTimeZone, setClientTimeZone] = useState('Asia/Kolkata');
  const [tzSearch, setTzSearch] = useState('');
  const [tzDropdownOpen, setTzDropdownOpen] = useState(false);

  const [currentYear, setCurrentYear] = useState(() => new Date().getFullYear());
  const [currentMonth, setCurrentMonth] = useState(() => new Date().getMonth());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [calendarOpen, setCalendarOpen] = useState(false);

  const [selectedHour, setSelectedHour] = useState('10');
  const [selectedMinute, setSelectedMinute] = useState('00');
  const [selectedPeriod, setSelectedPeriod] = useState<'AM' | 'PM'>('AM');

  const [isLoading, setIsLoading] = useState(false);
  const [bookingResult, setBookingResult] = useState<{
    ok: boolean;
    message: string;
    meetLink?: string;
    clientTime?: string;
  } | null>(null);

  // Auto-detect visitor IANA timezone on mount
  useEffect(() => {
    try {
      const detected = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (detected) setClientTimeZone(detected);
    } catch {
      // Keep fallback
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const allTimeZones = useMemo(() => {
    try {
      const intlAny = Intl as unknown as { supportedValuesOf?: (key: string) => string[] };
      if (typeof intlAny.supportedValuesOf === 'function') {
        return intlAny.supportedValuesOf('timeZone');
      }
    } catch {
      // Fallback below
    }
    return FALLBACK_TIMEZONES;
  }, []);

  const filteredTimeZones = useMemo(() => {
    const q = tzSearch.trim().toLowerCase();
    if (!q) return allTimeZones.slice(0, 60);
    return allTimeZones.filter((tz) => tz.toLowerCase().includes(q)).slice(0, 60);
  }, [allTimeZones, tzSearch]);

  const totalDays = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((p) => p - 1);
    } else {
      setCurrentMonth((p) => p - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((p) => p + 1);
    } else {
      setCurrentMonth((p) => p + 1);
    }
  };

  const handleDateSelect = (day: number) => {
    const d = new Date(currentYear, currentMonth, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (d < today) return;
    setSelectedDate(d);
    setCalendarOpen(false);
  };

  const isDateDisabled = (day: number) => {
    const d = new Date(currentYear, currentMonth, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return d < today;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedDate) {
      setBookingResult({ ok: false, message: 'Please select a preferred date first.' });
      setCalendarOpen(true);
      return;
    }

    setIsLoading(true);
    setBookingResult(null);

    let hour24 = parseInt(selectedHour, 10);
    if (selectedPeriod === 'PM' && hour24 !== 12) hour24 += 12;
    if (selectedPeriod === 'AM' && hour24 === 12) hour24 = 0;

    const utcDate = zonedWallTimeToUtcDate(
      selectedDate.getFullYear(),
      selectedDate.getMonth(),
      selectedDate.getDate(),
      hour24,
      parseInt(selectedMinute, 10),
      clientTimeZone
    );

    const clientDisplayTime = `${selectedDate.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })} at ${selectedHour}:${selectedMinute} ${selectedPeriod} (${clientTimeZone})`;

    try {
      const response = await fetch('/api/book-meeting', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          clientDateTimeISO: utcDate.toISOString(),
          clientTimeZone,
          preferredDateTime: clientDisplayTime,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setBookingResult({
          ok: true,
          message: 'Meeting scheduled! Confirmation & calendar invite sent.',
          meetLink: data.meetLink,
          clientTime: clientDisplayTime,
        });
        setFormData({ name: '', email: '', company: '', agenda: '' });
        setSelectedDate(null);
      } else {
        setBookingResult({
          ok: false,
          message: data.message || 'Could not schedule meeting. Please try again.',
        });
      }
    } catch {
      setBookingResult({
        ok: false,
        message: 'Network error. Please check your connection and try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const inputClass =
    'w-full bg-bone-elevated border border-bone-border rounded-xl px-4 py-3 text-base sm:text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-ink transition-colors';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-ink/80 backdrop-blur-md z-50 flex items-end sm:items-center justify-center sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 cursor-pointer" onClick={onClose} />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="book-meeting-title"
            className="relative w-full h-[100dvh] sm:h-auto sm:max-h-[92vh] max-w-2xl bg-bone text-ink sm:rounded-3xl border border-ink/15 shadow-2xl flex flex-col overflow-hidden z-10"
            initial={{ scale: 0.96, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 16 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {/* Header */}
            <div className="px-6 py-5 sm:px-8 sm:py-6 border-b border-bone-border bg-bone flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-coral font-semibold mb-1">
                  24/7 Global Scheduling
                </p>
                <h2 id="book-meeting-title" className="text-2xl sm:text-3xl font-black tracking-tight text-ink">
                  Book a Call
                </h2>
                <p className="text-ink-secondary text-xs sm:text-sm mt-1">
                  Pick any time in your timezone — we&apos;ll email your meeting link.
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-11 h-11 rounded-full border border-ink/15 bg-bone-elevated hover:bg-ink hover:text-bone text-ink flex items-center justify-center text-sm transition-colors flex-none"
                aria-label="Close booking modal"
              >
                ✕
              </button>
            </div>

            {/* Scrollable Body */}
            <div data-lenis-prevent className="overflow-y-auto flex-1 p-6 sm:p-8">
              {bookingResult?.ok ? (
                <div className="rounded-2xl bg-bone-elevated border border-coral/40 p-6 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-coral text-ink flex items-center justify-center mx-auto font-bold text-xl">
                    ✓
                  </div>
                  <h3 className="text-xl font-black text-ink">{bookingResult.message}</h3>
                  {bookingResult.clientTime && (
                    <p className="font-mono text-xs text-ink-secondary">
                      {bookingResult.clientTime}
                    </p>
                  )}
                  {bookingResult.meetLink && (
                    <div className="p-4 rounded-xl bg-bone border border-bone-border space-y-2">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                        Your Video Meeting Link
                      </p>
                      <a
                        href={bookingResult.meetLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block font-mono text-xs sm:text-sm text-coral hover:underline break-all font-semibold"
                      >
                        {bookingResult.meetLink}
                      </a>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setBookingResult(null);
                      onClose();
                    }}
                    className="px-6 py-3 min-h-[44px] rounded-full bg-ink text-bone text-sm font-semibold hover:bg-coral hover:text-ink transition-colors"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                  {/* Auto-Detected Timezone Bar + Override */}
                  <div className="col-span-1 md:col-span-2 relative">
                    <label className="block font-sans text-xs sm:text-sm font-semibold text-ink mb-1.5">
                      Your Timezone (Auto-Detected)
                    </label>
                    <button
                      type="button"
                      onClick={() => setTzDropdownOpen(!tzDropdownOpen)}
                      className="w-full bg-bone-elevated border border-bone-border hover:border-ink/40 rounded-xl px-4 py-3 text-left flex items-center justify-between gap-3 text-xs sm:text-sm font-sans text-ink min-h-[44px]"
                    >
                      <span className="truncate">{getTimezoneLabel(clientTimeZone)}</span>
                      <span className="text-coral font-semibold flex-none text-xs">
                        {tzDropdownOpen ? 'Close ▲' : 'Change ▼'}
                      </span>
                    </button>

                    {tzDropdownOpen && (
                      <div className="mt-2 p-3 rounded-2xl bg-bone-elevated border border-ink/20 shadow-xl space-y-2">
                        <input
                          type="text"
                          value={tzSearch}
                          onChange={(e) => setTzSearch(e.target.value)}
                          placeholder="Search city or timezone (e.g. London, New_York, Kolkata)..."
                          className="w-full bg-bone border border-bone-border rounded-lg px-3 py-2 text-base sm:text-xs font-mono text-ink focus:outline-none focus:border-ink"
                        />
                        <div className="max-h-44 overflow-y-auto space-y-1">
                          {filteredTimeZones.map((tz) => (
                            <button
                              key={tz}
                              type="button"
                              onClick={() => {
                                setClientTimeZone(tz);
                                setTzDropdownOpen(false);
                                setTzSearch('');
                              }}
                              className={`w-full text-left px-3 py-2 rounded-lg font-mono text-xs transition-colors ${
                                tz === clientTimeZone
                                  ? 'bg-coral text-ink font-semibold'
                                  : 'hover:bg-ink/5 text-ink-secondary'
                              }`}
                            >
                              {getTimezoneLabel(tz)}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Full Name */}
                  <div>
                    <label className="block font-sans text-xs sm:text-sm font-semibold text-ink mb-1.5">
                      Full Name<span className="text-coral ml-0.5">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className={inputClass}
                      placeholder="Alex Rivera"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block font-sans text-xs sm:text-sm font-semibold text-ink mb-1.5">
                      Email Address<span className="text-coral ml-0.5">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className={inputClass}
                      placeholder="alex@company.com"
                    />
                  </div>

                  {/* Company */}
                  <div className="col-span-1 md:col-span-2">
                    <label className="block font-sans text-xs sm:text-sm font-semibold text-ink mb-1.5">
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className={inputClass}
                      placeholder="Your Company (Optional)"
                    />
                  </div>

                  {/* Preferred Date */}
                  <div className="relative">
                    <label className="block font-sans text-xs sm:text-sm font-semibold text-ink mb-1.5">
                      Preferred Date<span className="text-coral ml-0.5">*</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setCalendarOpen(!calendarOpen)}
                      className={`${inputClass} flex items-center justify-between cursor-pointer text-left min-h-[46px]`}
                    >
                      <span className={selectedDate ? 'text-ink font-medium' : 'text-ink-muted'}>
                        {selectedDate
                          ? selectedDate.toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })
                          : 'Select date'}
                      </span>
                      <svg
                        className="w-4 h-4 text-coral flex-none"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <rect x="3" y="4" width="18" height="18" rx="3" strokeWidth="2" />
                        <path d="M16 2v4M8 2v4M3 10h18" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </button>

                    {calendarOpen && (
                      <div className="absolute left-0 top-full mt-1.5 z-30 w-[236px] p-3 rounded-2xl bg-bone-elevated border border-ink/20 shadow-[0_20px_50px_rgba(11,11,12,0.22)]">
                        <div className="flex items-center justify-between mb-2">
                          <button
                            type="button"
                            onClick={prevMonth}
                            className="w-7 h-7 rounded-full hover:bg-ink/10 flex items-center justify-center text-ink text-xs"
                            aria-label="Previous month"
                          >
                            ←
                          </button>
                          <span className="font-mono text-[11px] font-bold text-ink">
                            {MONTHS[currentMonth]} {currentYear}
                          </span>
                          <button
                            type="button"
                            onClick={nextMonth}
                            className="w-7 h-7 rounded-full hover:bg-ink/10 flex items-center justify-center text-ink text-xs"
                            aria-label="Next month"
                          >
                            →
                          </button>
                        </div>

                        <div className="grid grid-cols-7 gap-0.5 text-center font-mono text-[9px] text-ink-muted mb-1">
                          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                            <div key={d}>{d}</div>
                          ))}
                        </div>

                        <div className="grid grid-cols-7 gap-0.5 text-center justify-items-center">
                          {Array.from({ length: firstDayIndex }).map((_, i) => (
                            <div key={`empty-${i}`} className="w-7 h-7" />
                          ))}
                          {Array.from({ length: totalDays }, (_, i) => i + 1).map((day) => {
                            const disabled = isDateDisabled(day);
                            const isSelected =
                              selectedDate?.getDate() === day &&
                              selectedDate?.getMonth() === currentMonth &&
                              selectedDate?.getFullYear() === currentYear;
                            return (
                              <button
                                key={day}
                                type="button"
                                disabled={disabled}
                                onClick={() => handleDateSelect(day)}
                                className={`w-7 h-7 rounded-full font-mono text-[11px] transition-colors flex items-center justify-center ${
                                  isSelected
                                    ? 'bg-coral text-ink font-bold'
                                    : disabled
                                    ? 'text-ink-muted/40 cursor-not-allowed'
                                    : 'hover:bg-ink hover:text-bone text-ink'
                                }`}
                              >
                                {day}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Preferred Local Time */}
                  <div>
                    <label className="block font-sans text-xs sm:text-sm font-semibold text-ink mb-1.5">
                      Preferred Time (Your Local)<span className="text-coral ml-0.5">*</span>
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      <select
                        value={selectedHour}
                        onChange={(e) => setSelectedHour(e.target.value)}
                        className={`${inputClass} px-2 text-center`}
                        aria-label="Hour"
                      >
                        {['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'].map(
                          (h) => (
                            <option key={h} value={h}>
                              {h}
                            </option>
                          )
                        )}
                      </select>
                      <select
                        value={selectedMinute}
                        onChange={(e) => setSelectedMinute(e.target.value)}
                        className={`${inputClass} px-2 text-center`}
                        aria-label="Minute"
                      >
                        {['00', '15', '30', '45'].map((m) => (
                          <option key={m} value={m}>
                            {m}
                          </option>
                        ))}
                      </select>
                      <select
                        value={selectedPeriod}
                        onChange={(e) => setSelectedPeriod(e.target.value as 'AM' | 'PM')}
                        className={`${inputClass} px-2 text-center`}
                        aria-label="AM or PM"
                      >
                        <option value="AM">AM</option>
                        <option value="PM">PM</option>
                      </select>
                    </div>
                  </div>

                  {/* Agenda */}
                  <div className="col-span-1 md:col-span-2">
                    <label className="block font-sans text-xs sm:text-sm font-semibold text-ink mb-1.5">
                      Meeting Agenda<span className="text-coral ml-0.5">*</span>
                    </label>
                    <textarea
                      name="agenda"
                      value={formData.agenda}
                      onChange={(e) => setFormData({ ...formData, agenda: e.target.value })}
                      required
                      rows={3}
                      className={`${inputClass} resize-none leading-relaxed`}
                      placeholder="Briefly describe what you'd like to discuss (Web, Mobile, AI, or Product)..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="col-span-1 md:col-span-2 mt-1 min-h-[48px] rounded-full bg-coral hover:bg-coral-hover text-ink font-semibold text-sm tracking-wide shadow-[0_6px_20px_rgba(255,107,69,0.28)] transition-all disabled:opacity-50"
                  >
                    {isLoading ? 'Scheduling Call...' : 'Confirm & Get Meeting Link'}
                  </button>

                  {bookingResult && !bookingResult.ok && (
                    <div className="col-span-1 md:col-span-2 text-center text-xs sm:text-sm font-medium py-2 px-4 rounded-xl bg-red-500/10 text-red-800 border border-red-500/30">
                      {bookingResult.message}
                    </div>
                  )}
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
