import { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  GraduationCap,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Users,
  XCircle,
} from 'lucide-react';
import { motion } from 'motion/react';
import type {
  DiningSession,
  ReservationRecord,
  SeatingArea,
  SiteConfig,
} from '../types';
import { JellyWave } from './RetroUi';

interface ContactPageProps {
  config: SiteConfig;
  reservations: ReservationRecord[];
  onCreateReservation: (
    payload: Omit<ReservationRecord, 'reservationId' | 'createdAt' | 'status'>
  ) => ReservationRecord;
  onCancelReservation: (reservationId: string) => void;
}

const TIME_SLOTS = [
  '11:30 AM',
  '12:30 PM',
  '01:30 PM',
  '02:30 PM',
  '04:30 PM',
  '06:00 PM',
  '07:00 PM',
  '07:30 PM',
  '08:00 PM',
  '08:30 PM',
  '09:00 PM',
  '09:45 PM',
  '10:15 PM',
];

const SEATING_AREAS: SeatingArea[] = [
  'Emerald Cushioned Booth',
  'Main Dining Table',
  'Window Glass Table',
  'Any Available Table',
];

const DINING_SESSIONS: DiningSession[] = [
  'A La Carte Dining',
  'Student & Friends Gathering',
  'Jain Family Dining',
  'Birthday / Group Table',
];

function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function ContactPage({
  config,
  reservations,
  onCreateReservation,
  onCancelReservation,
}: ContactPageProps) {
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [partySize, setPartySize] = useState('4');
  const [date, setDate] = useState(getTodayDateString);
  const [timeSlot, setTimeSlot] = useState('07:30 PM');
  const [seatingArea, setSeatingArea] = useState<SeatingArea>('Emerald Cushioned Booth');
  const [diningSession, setDiningSession] = useState<DiningSession>('A La Carte Dining');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [latestPass, setLatestPass] = useState<ReservationRecord | null>(null);

  const handleReserve = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setFormError('Please enter your name for the table reservation.');
      return;
    }
    const cleanPhone = guestPhone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!date) {
      setFormError('Please choose a preferred reservation date.');
      return;
    }
    setFormError('');

    const created = onCreateReservation({
      guestName: guestName.trim(),
      guestPhone: guestPhone.trim(),
      guestEmail: guestEmail.trim(),
      partySize,
      date,
      timeSlot,
      seatingArea,
      diningSession,
      notes: notes.trim(),
    });
    setLatestPass(created);
  };

  return (
    <div className="bg-[#FAF6EE] text-[#1C1B19] min-h-screen pb-16 overflow-x-clip">
      {/* Espresso Masthead */}
      <section className="bg-[#120E0C] text-[#FAF6EE] pt-10 sm:pt-14 pb-8 sm:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#E0B45C]">
            Table Reservations &amp; Info
          </p>
          <h1 className="mt-2 font-serif italic text-4xl sm:text-5xl font-bold text-white leading-tight">
            Reserve a Table at Neopolitan
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#FAF6EE]/80 max-w-2xl leading-relaxed">
            Book your booth or group table opposite Sumandeep Vidhyapeeth on Waghodia Road. Walk-in
            diners and group reservations welcome daily from 11:00 AM to 11:00 PM.
          </p>
        </div>
      </section>

      <JellyWave fill="#120E0C" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Details & Student Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="bg-white rounded-2xl border border-[#1C1B19]/12 shadow-sm p-6 sm:p-8 space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#B82925] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="font-serif text-lg font-bold text-[#1C1B19]">
                    Restaurant Address
                  </h2>
                  <p className="mt-0.5 text-sm text-[#1C1B19]/80 leading-relaxed">{config.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#B82925] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="font-serif text-lg font-bold text-[#1C1B19]">
                    Phone &amp; Reservations Desk
                  </h2>
                  <a
                    href={`tel:${config.phone.replace(/\s+/g, '')}`}
                    className="mt-0.5 inline-block text-sm font-semibold text-[#1C1B19] hover:text-[#B82925] tabular-nums"
                  >
                    {config.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#B82925] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="font-serif text-lg font-bold text-[#1C1B19]">Opening Hours</h2>
                  <p className="mt-0.5 text-sm text-[#1C1B19]/80">{config.openingHours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#59634A] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="font-serif text-lg font-bold text-[#1C1B19]">Email</h2>
                  <p className="mt-0.5 text-sm text-[#1C1B19]/75">{config.email}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#1C1B19]/10 grid grid-cols-1 sm:flex flex-wrap gap-3">
                <motion.a
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  href={config.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group justify-center inline-flex items-center gap-2 px-5 py-3 sm:py-2.5 rounded-full bg-[#120E0C] text-[#FAF6EE] text-xs sm:text-sm font-semibold hover:bg-[#2c2521] transition-colors shadow-sm whitespace-nowrap"
                >
                  <span className="relative flex items-center justify-center">
                    <span
                      aria-hidden="true"
                      className="absolute w-3.5 h-3.5 rounded-full bg-[#E0B45C]/45 animate-ping"
                    />
                    <Navigation
                      className="relative w-4 h-4 text-[#E0B45C] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                  <span>Get Directions</span>
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  href={`tel:${config.phone.replace(/\s+/g, '')}`}
                  className="justify-center inline-flex items-center gap-2 px-5 py-3 sm:py-2.5 rounded-full bg-[#B82925] text-white text-xs sm:text-sm font-semibold hover:bg-[#991F1B] transition-colors shadow-sm whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {config.phone}</span>
                </motion.a>
              </div>
            </div>

            <div className="bg-[#59634A] text-white rounded-2xl p-6 space-y-2.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FAF6EE]/90">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
                <span>Campus &amp; Student Offer</span>
              </div>
              <h2 className="font-serif text-2xl font-bold text-white">
                Extra 5% Off for Students
              </h2>
              <p className="text-sm text-[#FAF6EE]/90 leading-relaxed">
                Students dining at our Waghodia Road café or ordering online receive an extra 5% off
                with code <strong className="text-white">STUDENT5</strong> — present your student
                ID at the counter or enable it in your bag.
              </p>
            </div>
          </motion.div>

          {/* Reservation Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.88, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="bg-white rounded-2xl border border-[#1C1B19]/12 shadow-sm p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#1C1B19]/10">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1B19]">
                    Book Your Dining Table
                  </h2>
                  <p className="mt-1 text-xs text-[#1C1B19]/65">
                    Reservations available daily 11:30 AM – 10:15 PM · Instant confirmation pass
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#59634A]">
                  Veg, Non-Veg &amp; Jain Friendly
                </span>
              </div>

              {latestPass ? (
                <div className="mt-6 p-6 rounded-2xl bg-[#FAF6EE] border border-[#1C1B19]/12 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-[#59634A] font-semibold text-sm">
                        <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                        <span>Table Reservation Confirmed</span>
                      </div>
                      <p className="mt-1 font-serif text-2xl font-bold text-[#1C1B19]">
                        {latestPass.guestName} · {latestPass.partySize} Guests
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-[11px] uppercase tracking-wider text-[#1C1B19]/55 block">
                        Booking ID
                      </span>
                      <span className="font-mono text-sm font-bold text-[#B82925]">
                        {latestPass.reservationId}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-white p-4 rounded-xl border border-[#1C1B19]/10">
                    <p>
                      <span className="text-[#1C1B19]/60">Date &amp; Slot:</span>{' '}
                      <span className="font-semibold text-[#1C1B19]">
                        {latestPass.date} at {latestPass.timeSlot}
                      </span>
                    </p>
                    <p>
                      <span className="text-[#1C1B19]/60">Seating:</span>{' '}
                      <span className="font-semibold text-[#1C1B19]">{latestPass.seatingArea}</span>
                    </p>
                    <p>
                      <span className="text-[#1C1B19]/60">Session:</span>{' '}
                      <span className="font-semibold text-[#1C1B19]">{latestPass.diningSession}</span>
                    </p>
                    <p>
                      <span className="text-[#1C1B19]/60">Contact:</span>{' '}
                      <span className="font-semibold text-[#1C1B19] tabular-nums">
                        {latestPass.guestPhone}
                      </span>
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#120E0C] text-white text-xs">
                    <p className="font-semibold text-sm text-[#E0B45C]">
                      Table Held at Waghodia Road Desk
                    </p>
                    <p className="text-[#FAF6EE]/80 mt-1">
                      Please arrive 10 minutes before your slot. Students enjoy Extra 5% Off with
                      valid Student ID (STUDENT5).
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setLatestPass(null);
                      setGuestName('');
                      setGuestPhone('');
                      setGuestEmail('');
                      setNotes('');
                    }}
                    className="px-5 py-2.5 rounded-full bg-[#120E0C] text-[#FAF6EE] text-xs sm:text-sm font-semibold hover:bg-[#B82925] transition-colors cursor-pointer"
                  >
                    Book Another Table
                  </button>
                </div>
              ) : (
                <form onSubmit={handleReserve} name="tableReservationForm" className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="res-guest-name" className="block text-xs font-semibold text-[#1C1B19] mb-1">
                        Guest Name *
                      </label>
                      <input
                        id="res-guest-name"
                        name="guestName"
                        type="text"
                        required
                        minLength={2}
                        maxLength={60}
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="Full name"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#1C1B19]/15 text-sm focus:outline-none focus:border-[#B82925]"
                      />
                    </div>
                    <div>
                      <label htmlFor="res-guest-phone" className="block text-xs font-semibold text-[#1C1B19] mb-1">
                        Mobile Number *
                      </label>
                      <input
                        id="res-guest-phone"
                        name="guestPhone"
                        type="tel"
                        required
                        minLength={10}
                        maxLength={15}
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        placeholder="10-digit phone"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#1C1B19]/15 text-sm tabular-nums focus:outline-none focus:border-[#B82925]"
                      />
                    </div>
                    <div>
                      <label htmlFor="res-guest-email" className="block text-xs font-semibold text-[#1C1B19] mb-1">
                        Email (Optional)
                      </label>
                      <input
                        id="res-guest-email"
                        name="guestEmail"
                        type="email"
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#1C1B19]/15 text-sm focus:outline-none focus:border-[#B82925]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="res-date" className="block text-xs font-semibold text-[#1C1B19] mb-1">
                        Reservation Date *
                      </label>
                      <input
                        id="res-date"
                        name="reservationDate"
                        type="date"
                        required
                        min={getTodayDateString()}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#1C1B19]/15 text-sm focus:outline-none focus:border-[#B82925]"
                      />
                    </div>
                    <div>
                      <label htmlFor="res-time-slot" className="block text-xs font-semibold text-[#1C1B19] mb-1">
                        Time Slot *
                      </label>
                      <select
                        id="res-time-slot"
                        name="timeSlot"
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#1C1B19]/15 text-sm focus:outline-none focus:border-[#B82925]"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="res-party-size" className="block text-xs font-semibold text-[#1C1B19] mb-1">
                        Party Size *
                      </label>
                      <select
                        id="res-party-size"
                        name="partySize"
                        value={partySize}
                        onChange={(e) => setPartySize(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#1C1B19]/15 text-sm focus:outline-none focus:border-[#B82925]"
                      >
                        {['2', '3', '4', '6', '8', '10', '12+'].map((n) => (
                          <option key={n} value={n}>
                            {n} Guests
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="res-seating-area" className="block text-xs font-semibold text-[#1C1B19] mb-1">
                        Preferred Seating Area
                      </label>
                      <select
                        id="res-seating-area"
                        name="seatingArea"
                        value={seatingArea}
                        onChange={(e) => setSeatingArea(e.target.value as SeatingArea)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#1C1B19]/15 text-sm focus:outline-none focus:border-[#B82925]"
                      >
                        {SEATING_AREAS.map((area) => (
                          <option key={area} value={area}>
                            {area}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="res-dining-session" className="block text-xs font-semibold text-[#1C1B19] mb-1">
                        Dining Session
                      </label>
                      <select
                        id="res-dining-session"
                        name="diningSession"
                        value={diningSession}
                        onChange={(e) => setDiningSession(e.target.value as DiningSession)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#1C1B19]/15 text-sm focus:outline-none focus:border-[#B82925]"
                      >
                        {DINING_SESSIONS.map((session) => (
                          <option key={session} value={session}>
                            {session}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="res-notes" className="block text-xs font-semibold text-[#1C1B19] mb-1">
                      Special Requests / Jain Preparation Note
                    </label>
                    <textarea
                      id="res-notes"
                      name="specialNotes"
                      rows={2}
                      maxLength={280}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Jain pizzas required, birthday table request, student group table..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#1C1B19]/15 text-sm focus:outline-none focus:border-[#B82925]"
                    />
                  </div>

                  {formError && (
                    <p className="text-xs font-semibold text-[#B82925] bg-[#B82925]/10 border border-[#B82925]/25 px-3 py-2 rounded-xl">
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-full bg-[#B82925] text-white text-sm font-semibold hover:bg-[#991F1B] transition-colors shadow-md cursor-pointer"
                  >
                    Confirm Table Reservation
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>

        {/* Active Bookings */}
        {reservations.length > 0 && (
          <section className="bg-white rounded-2xl border border-[#1C1B19]/12 shadow-sm p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#1C1B19]">
                  Your Table Bookings
                </h2>
                <p className="text-xs text-[#1C1B19]/65 mt-0.5">
                  Manage upcoming dining reservations or share your Booking ID at the reception desk.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#59634A]">
                {reservations.filter((r) => r.status !== 'Cancelled').length} Active
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reservations.map((res) => (
                <div
                  key={res.reservationId}
                  className="p-4 rounded-xl bg-[#FAF6EE] border border-[#1C1B19]/10 flex flex-col justify-between gap-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-mono font-bold text-[#B82925]">
                          {res.reservationId}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={`font-semibold ${
                            res.status === 'Confirmed'
                              ? 'text-[#59634A]'
                              : res.status === 'Cancelled'
                              ? 'text-[#B82925]'
                              : 'text-[#1C1B19]'
                          }`}
                        >
                          {res.status}
                        </span>
                      </div>
                      <h3 className="mt-1 font-serif text-xl font-bold text-[#1C1B19]">
                        {res.guestName}
                      </h3>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#1C1B19]/80">
                    <p className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#B82925]" aria-hidden="true" />
                      <span>
                        {res.date} · {res.timeSlot}
                      </span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#59634A]" aria-hidden="true" />
                      <span>{res.partySize} Guests</span>
                    </p>
                    <p className="sm:col-span-2 text-[#1C1B19]/70">
                      {res.diningSession} · {res.seatingArea}
                    </p>
                  </div>

                  {res.status === 'Confirmed' && (
                    <div className="pt-2 border-t border-[#1C1B19]/10 flex justify-end">
                      <button
                        type="button"
                        onClick={() => onCancelReservation(res.reservationId)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#B82925] hover:underline cursor-pointer"
                      >
                        <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Cancel Reservation</span>
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
