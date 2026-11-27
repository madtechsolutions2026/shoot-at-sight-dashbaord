import React, { useState } from 'react';
import { StudioProvider, useStudio } from './context/StudioContext';
import Sidebar from './components/layout/Sidebar';
import TopBar from './components/layout/TopBar';
import Modal from './components/ui/Modal';
import Toast from './components/ui/Toast';
import Overview from './pages/Overview';
import Clients from './pages/Clients';
import Quotations from './pages/Quotations';
import CalendarView from './pages/CalendarView';
import Invoices from './pages/Invoices';
import ModulePage from './pages/ModulePage';

function DashboardShell() {
  const [activeTab, setActiveTab] = useState('overview');
  const [showNewBookingModal, setShowNewBookingModal] = useState(false);
  const { addClient, addCalendarEvent, toast, dismissToast, settings } = useStudio();

  const [bookingForm, setBookingForm] = useState({
    couple: '',
    phone: '',
    city: 'Bengaluru',
    weddingDate: '',
    venue: '',
    package: 'Signature',
    value: '280000',
    paid: '84000',
  });

  const handleQuickBookingSubmit = (e) => {
    e.preventDefault();
    if (!bookingForm.couple.trim()) return;
    addClient(bookingForm);
    if (bookingForm.weddingDate) {
      addCalendarEvent({
        title: `${bookingForm.couple} · Wedding`,
        date: '2026-11-29',
        day: 29,
        type: 'Wedding',
        venue: bookingForm.venue || bookingForm.city,
        crew: 'Vikram, Karan',
      });
    }
    setBookingForm({
      couple: '',
      phone: '',
      city: 'Bengaluru',
      weddingDate: '',
      venue: '',
      package: 'Signature',
      value: '280000',
      paid: '84000',
    });
    setShowNewBookingModal(false);
    setActiveTab('clients');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <Overview onNavigate={setActiveTab} onOpenNewBooking={() => setShowNewBookingModal(true)} />;
      case 'clients':
        return <Clients onNavigate={setActiveTab} />;
      case 'quotations':
        return <Quotations onNavigate={setActiveTab} />;
      case 'calendar':
        return <CalendarView onNavigate={setActiveTab} />;
      case 'invoices':
        return <Invoices onNavigate={setActiveTab} />;
      default:
        return <ModulePage moduleId={activeTab} onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-ivory text-charcoal flex print:bg-white print:block">
      <Sidebar activeTab={activeTab} onSelectTab={setActiveTab} />

      <div className="flex-1 ml-[216px] print:ml-0 print:m-0 print:p-0 min-w-0 flex flex-col min-h-screen">
        <TopBar
          activeTitle={activeTab}
          onSelectTab={setActiveTab}
          onOpenNewBooking={() => setShowNewBookingModal(true)}
        />

        <main className="flex-1 p-8 print:p-0 print:m-0 overflow-y-auto">{renderContent()}</main>
      </div>

      {/* Global Quick New Booking Modal */}
      <Modal
        isOpen={showNewBookingModal}
        onClose={() => setShowNewBookingModal(false)}
        title="New Wedding Booking"
        subtitle="Create a client profile, lock the booking value, and sync to your studio pipeline."
      >
        <form onSubmit={handleQuickBookingSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase tracking-wider mb-1">
                Couple Names *
              </label>
              <input
                required
                type="text"
                placeholder="e.g. Ananya & Kabir"
                value={bookingForm.couple}
                onChange={(e) => setBookingForm({ ...bookingForm, couple: e.target.value })}
                className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px] focus:outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase tracking-wider mb-1">
                Phone / WhatsApp
              </label>
              <input
                type="text"
                placeholder="+91 98450 00000"
                value={bookingForm.phone}
                onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px] focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase tracking-wider mb-1">
                City
              </label>
              <input
                type="text"
                value={bookingForm.city}
                onChange={(e) => setBookingForm({ ...bookingForm, city: e.target.value })}
                className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px] focus:outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase tracking-wider mb-1">
                Wedding Date
              </label>
              <input
                type="text"
                placeholder="e.g. 29 Nov 2026"
                value={bookingForm.weddingDate}
                onChange={(e) => setBookingForm({ ...bookingForm, weddingDate: e.target.value })}
                className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px] focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-warm-grey uppercase tracking-wider mb-1">
              Venue
            </label>
            <input
              type="text"
              placeholder="e.g. ITC Windsor, Bengaluru"
              value={bookingForm.venue}
              onChange={(e) => setBookingForm({ ...bookingForm, venue: e.target.value })}
              className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px] focus:outline-none focus:border-gold"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase tracking-wider mb-1">
                Package
              </label>
              <select
                value={bookingForm.package}
                onChange={(e) => {
                  const pkg = settings.packages.find((p) => p.name === e.target.value);
                  setBookingForm({
                    ...bookingForm,
                    package: e.target.value,
                    value: pkg ? String(pkg.price) : bookingForm.value,
                    paid: pkg ? String(Math.round(pkg.price * 0.3)) : bookingForm.paid,
                  });
                }}
                className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px] focus:outline-none focus:border-gold"
              >
                {settings.packages.map((p) => (
                  <option key={p.name} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase tracking-wider mb-1">
                Package Value (₹)
              </label>
              <input
                type="number"
                value={bookingForm.value}
                onChange={(e) => setBookingForm({ ...bookingForm, value: e.target.value })}
                className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px] focus:outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase tracking-wider mb-1">
                Advance Paid (₹)
              </label>
              <input
                type="number"
                value={bookingForm.paid}
                onChange={(e) => setBookingForm({ ...bookingForm, paid: e.target.value })}
                className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px] focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-3 border-t border-border-luxury">
            <button
              type="button"
              onClick={() => setShowNewBookingModal(false)}
              className="px-4 py-2 rounded-md border border-border-luxury text-[13px] text-charcoal hover:bg-ivory"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-md bg-gold hover:bg-gold-hover text-white text-[13px] font-medium"
            >
              Create Booking
            </button>
          </div>
        </form>
      </Modal>

      <Toast toast={toast} onDismiss={dismissToast} />
    </div>
  );
}

export default function App() {
  return (
    <StudioProvider>
      <DashboardShell />
    </StudioProvider>
  );
}
