import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, Award, Star, X, CheckCircle2 } from 'lucide-react';
import api, { formatINR } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useRazorpayCheckout } from '../hooks/useRazorpayCheckout';
import RazorpayDemoModal from '../components/RazorpayDemoModal';

export default function PersonalTrainingPage() {
  const { user, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const { launchCheckout, demoModalState } = useRazorpayCheckout();

  const [programs, setPrograms] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [difficultyFilter, setDifficultyFilter] = useState('ALL');
  const [bookingModal, setBookingModal] = useState(null);
  const [bookingForm, setBookingForm] = useState({
    sessionDate: new Date(Date.now() + 86400000 * 2).toISOString().slice(0, 10),
    timeSlot: '06:00 AM',
    packageName: '',
    goals: '',
  });

  useEffect(() => {
    const load = async () => {
      const [progRes, trRes] = await Promise.all([
        api.get('/training/programs'),
        api.get('/training/trainers'),
      ]);
      setPrograms(progRes.data.programs || []);
      setTrainers(trRes.data.trainers || []);
    };
    load();
  }, []);

  const filteredPrograms =
    difficultyFilter === 'ALL'
      ? programs
      : programs.filter((p) => p.difficulty === difficultyFilter);

  const openBookProgram = (program) => {
    if (!isAuthenticated) {
      showToast('Please sign in to book personal training.', 'info');
      navigate('/login');
      return;
    }
    setBookingModal({ trainer: program.trainer, program, price: program.price });
    setBookingForm((f) => ({
      ...f,
      packageName: program.name,
      timeSlot: program.trainer?.availability?.[0]?.slots?.[0] || '06:00 AM',
    }));
  };

  const openBookTrainer = (trainer) => {
    if (!isAuthenticated) {
      showToast('Please sign in to book a trainer session.', 'info');
      navigate('/login');
      return;
    }
    const defaultPkg = trainer.trainingPackages?.[0];
    setBookingModal({
      trainer,
      program: null,
      price: defaultPkg ? defaultPkg.price : trainer.hourlyRate,
    });
    setBookingForm((f) => ({
      ...f,
      packageName: defaultPkg ? defaultPkg.name : 'Single Session',
      timeSlot: trainer.availability?.[0]?.slots?.[0] || '06:00 AM',
    }));
  };

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    if (!bookingModal) return;

    try {
      const { data } = await api.post('/training/bookings/checkout', {
        trainerId: bookingModal.trainer._id,
        programId: bookingModal.program?._id || null,
        packageName: bookingForm.packageName,
        sessionDate: bookingForm.sessionDate,
        timeSlot: bookingForm.timeSlot,
      });

      await launchCheckout({
        paymentOrder: data.paymentOrder,
        title: bookingForm.packageName,
        description: `Coaching with ${bookingModal.trainer.name} on ${bookingForm.sessionDate} (${bookingForm.timeSlot})`,
        user,
        onVerify: async (verifyPayload) => {
          const res = await api.post('/training/bookings/verify', {
            trainerId: bookingModal.trainer._id,
            programId: bookingModal.program?._id || null,
            packageName: bookingForm.packageName,
            sessionDate: bookingForm.sessionDate,
            timeSlot: bookingForm.timeSlot,
            goals: bookingForm.goals,
            price: data.amount,
            ...verifyPayload,
          });
          showToast(res.data.message);
          setBookingModal(null);
          navigate('/dashboard');
        },
      });
    } catch (err) {
      if (err.message !== 'Payment cancelled by user.') {
        showToast(err.response?.data?.message || err.message || 'Booking failed.', 'error');
      }
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <RazorpayDemoModal modalState={demoModalState} />

      <div className="border-b border-zinc-800 pb-8">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF6B00]">
          1-on-1 Coaching &amp; Structured Programs
        </p>
        <h1 className="section-title mt-1">PERSONAL TRAINING &amp; COACHING</h1>
        <p className="mt-2 max-w-2xl text-sm text-zinc-400">
          Explore 10 goal-specific training tracks led by certified IRON ELITE coaches. Book
          available time slots online and manage rescheduling directly in your dashboard.
        </p>
      </div>

      {/* Certified Trainers */}
      <section className="mt-10">
        <h2 className="font-display text-3xl font-bold uppercase text-white">
          Meet Our Certified Trainers
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {trainers.map((tr) => (
            <div key={tr._id} className="card-surface flex flex-col overflow-hidden">
              <img src={tr.photo} alt={tr.name} className="aspect-[4/3] w-full object-cover" />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#FF6B00]">{tr.experienceYears} Yrs Exp</span>
                  <span className="flex items-center gap-1 text-amber-400">
                    <Star className="h-3.5 w-3.5 fill-current" /> {tr.rating}
                  </span>
                </div>
                <h3 className="mt-1 font-display text-2xl font-bold uppercase text-white">
                  {tr.name}
                </h3>
                <p className="mt-2 line-clamp-3 text-xs text-zinc-400">{tr.bio}</p>

                <div className="mt-3 space-y-1 text-[11px] text-zinc-300">
                  {tr.qualifications.slice(0, 2).map((q) => (
                    <p key={q} className="flex items-center gap-1.5">
                      <Award className="h-3.5 w-3.5 shrink-0 text-[#FF6B00]" />
                      {q}
                    </p>
                  ))}
                </div>

                <div className="mt-auto pt-5">
                  <p className="mb-2 text-xs text-zinc-400">
                    From <strong className="text-white">{formatINR(tr.hourlyRate)}</strong> / session
                  </p>
                  <button
                    onClick={() => openBookTrainer(tr)}
                    className="btn-primary w-full py-2.5 text-xs uppercase"
                  >
                    <Calendar className="h-3.5 w-3.5" /> Book Trainer
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10 Training Programs */}
      <section className="mt-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h2 className="font-display text-3xl font-bold uppercase text-white">
            10 Specialized Training Programs
          </h2>
          <div className="flex flex-wrap gap-2">
            {['ALL', 'Beginner', 'Intermediate', 'Advanced', 'All Levels'].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setDifficultyFilter(lvl)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold uppercase ${
                  difficultyFilter === lvl
                    ? 'bg-[#FF6B00] text-black'
                    : 'border border-zinc-800 bg-[#181818] text-zinc-300'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {filteredPrograms.map((prog) => (
            <div key={prog._id} className="card-surface flex flex-col overflow-hidden p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="rounded bg-[#FF6B00]/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FF6B00]">
                    {prog.difficulty}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-extrabold uppercase text-white">
                    {prog.name}
                  </h3>
                  <p className="mt-1 flex items-center gap-2 text-xs text-zinc-400">
                    <Clock className="h-3.5 w-3.5 text-[#FF6B00]" />
                    {prog.duration}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-display text-3xl font-extrabold text-[#FF6B00]">
                    {formatINR(prog.price)}
                  </p>
                  <p className="text-[11px] text-zinc-500">Full Program</p>
                </div>
              </div>

              <p className="mt-3 text-sm text-zinc-300">{prog.description}</p>

              {/* Weekly Schedule Preview */}
              <div className="mt-4 rounded-xl border border-zinc-800 bg-[#0d0d0d] p-3.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                  Weekly Schedule
                </p>
                <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
                  {prog.weeklySchedule?.map((day) => (
                    <div key={day.day} className="flex items-center gap-2 text-xs text-zinc-300">
                      <span className="w-9 font-bold text-[#FF6B00]">{day.day}</span>
                      <span className="truncate">{day.focus}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-zinc-800 pt-4">
                {prog.trainer && (
                  <div className="flex items-center gap-3">
                    <img
                      src={prog.trainer.photo}
                      alt={prog.trainer.name}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <div className="text-xs">
                      <p className="font-bold text-white">{prog.trainer.name}</p>
                      <p className="text-zinc-400">{prog.trainer.experienceYears} yrs exp</p>
                    </div>
                  </div>
                )}

                <button
                  onClick={() => openBookProgram(prog)}
                  className="btn-primary px-5 py-2.5 text-xs uppercase"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Booking Modal */}
      {bookingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="card-surface w-full max-w-lg p-6">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div>
                <p className="text-xs font-bold uppercase text-[#FF6B00]">Schedule Coaching</p>
                <h3 className="font-display text-2xl font-extrabold uppercase text-white">
                  {bookingModal.trainer?.name}
                </h3>
              </div>
              <button
                onClick={() => setBookingModal(null)}
                className="rounded-lg p-1 text-zinc-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmBooking} className="mt-5 space-y-4">
              {!bookingModal.program && bookingModal.trainer?.trainingPackages?.length > 0 && (
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase text-zinc-400">
                    Training Package
                  </label>
                  <select
                    value={bookingForm.packageName}
                    onChange={(e) => {
                      const pkg = bookingModal.trainer.trainingPackages.find(
                        (p) => p.name === e.target.value
                      );
                      setBookingForm((f) => ({ ...f, packageName: e.target.value }));
                      if (pkg) setBookingModal((m) => ({ ...m, price: pkg.price }));
                    }}
                    className="input-dark"
                  >
                    {bookingModal.trainer.trainingPackages.map((pkg) => (
                      <option key={pkg._id || pkg.name} value={pkg.name}>
                        {pkg.name} — {formatINR(pkg.price)}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase text-zinc-400">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().slice(0, 10)}
                    value={bookingForm.sessionDate}
                    onChange={(e) => setBookingForm((f) => ({ ...f, sessionDate: e.target.value }))}
                    className="input-dark"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase text-zinc-400">
                    Time Slot
                  </label>
                  <select
                    value={bookingForm.timeSlot}
                    onChange={(e) => setBookingForm((f) => ({ ...f, timeSlot: e.target.value }))}
                    className="input-dark"
                  >
                    {['06:00 AM', '07:30 AM', '09:00 AM', '04:30 PM', '06:00 PM', '07:30 PM'].map(
                      (slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      )
                    )}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase text-zinc-400">
                  Training Goals / Notes
                </label>
                <textarea
                  rows={2}
                  value={bookingForm.goals}
                  onChange={(e) => setBookingForm((f) => ({ ...f, goals: e.target.value }))}
                  placeholder="Any injuries, target weight, or strength benchmarks..."
                  className="input-dark"
                />
              </div>

              <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-[#0c0c0c] p-3.5 text-sm">
                <span className="text-zinc-400">Total Fee</span>
                <span className="font-display text-2xl font-extrabold text-[#FF6B00]">
                  {formatINR(bookingModal.price)}
                </span>
              </div>

              <button type="submit" className="btn-primary w-full py-3 text-xs uppercase">
                <CheckCircle2 className="h-4 w-4" /> Proceed to Secure Payment
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
