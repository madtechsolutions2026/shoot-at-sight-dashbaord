import React, { useState } from 'react';
import { Download, Plus, MessageCircle, ArrowRight, Calendar, MapPin, Users, Search } from 'lucide-react';
import { useStudio } from '../../context/StudioContext';
import { exportToCSV, formatINR, parseINR } from '../../utils/formatters';
import Modal from '../../components/ui/Modal';

export function EnquiriesModule({ onNavigate }) {
  const { enquiries, addEnquiry, updateEnquiryStage, convertEnquiryToBooking, showToast } = useStudio();
  const [stageFilter, setStageFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    couple: '',
    phone: '',
    city: 'Bengaluru',
    weddingDate: '',
    source: 'Instagram',
    budget: '300000',
    packageInterest: 'Signature',
    notes: '',
  });

  const stages = ['All', 'New', 'Call Scheduled', 'Quote Sent', 'Follow-up', 'Converted'];
  const filtered = stageFilter === 'All' ? enquiries : enquiries.filter((e) => e.stage === stageFilter);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.couple.trim()) return;
    addEnquiry(form);
    setShowModal(false);
    setForm({ couple: '', phone: '', city: 'Bengaluru', weddingDate: '', source: 'Instagram', budget: '300000', packageInterest: 'Signature', notes: '' });
  };

  return (
    <div className="space-y-6 pb-12 max-w-[1240px]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-semibold tracking-[0.2em] uppercase text-warm-grey">THE VERY FIRST SPARK</div>
          <h1 className="font-serif text-[38px] font-medium text-charcoal leading-tight mt-1">Enquiries</h1>
          <p className="text-[14px] text-warm-grey mt-0.5">From curious questions to beautiful wedding visions.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => {
              exportToCSV('shootatsight-enquiries.csv', filtered);
              showToast(`Exported ${filtered.length} enquiries`);
            }}
            className="flex items-center space-x-1.5 bg-surface border border-border-luxury px-3.5 py-2 rounded-md text-[13px] font-medium text-charcoal hover:bg-ivory"
          >
            <Download className="w-3.5 h-3.5 text-warm-grey" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center space-x-1.5 bg-gold hover:bg-gold-hover text-white px-4 py-2 rounded-md text-[13px] font-medium shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>New enquiry</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle">
          <div className="text-[13px] text-warm-grey">Total leads</div>
          <div className="text-[26px] font-bold text-charcoal my-1.5">{enquiries.length}</div>
          <div className="text-[12px] text-warm-grey">{enquiries.filter((e) => e.stage === 'New').length} new awaiting call</div>
        </div>
        <div className="bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle">
          <div className="text-[13px] text-warm-grey">Top lead source</div>
          <div className="text-[26px] font-bold text-charcoal my-1.5">Instagram</div>
          <div className="text-[12px] text-warm-grey">Followed by Referrals & Website</div>
        </div>
        <div className="bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle">
          <div className="text-[13px] text-warm-grey">Pipeline value</div>
          <div className="text-[26px] font-bold text-charcoal my-1.5">
            {formatINR(enquiries.reduce((s, e) => s + parseINR(e.budget), 0))}
          </div>
          <div className="text-[12px] text-sage font-medium">Estimated enquiry potential</div>
        </div>
      </div>

      <div className="bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle space-y-4">
        <div className="flex flex-wrap items-center gap-2 border-b border-border-luxury pb-3">
          {stages.map((st) => (
            <button
              key={st}
              onClick={() => setStageFilter(st)}
              className={`px-3 py-1.5 rounded-md text-[12px] font-medium transition-colors ${
                stageFilter === st ? 'bg-charcoal text-white' : 'bg-ivory text-warm-grey hover:text-charcoal'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border-luxury text-[11px] uppercase tracking-wider text-warm-grey font-semibold">
                <th className="py-2.5 px-3">COUPLE / SOURCE</th>
                <th className="py-2.5 px-3">WEDDING DATE</th>
                <th className="py-2.5 px-3">PACKAGE / BUDGET</th>
                <th className="py-2.5 px-3">STAGE</th>
                <th className="py-2.5 px-3 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-luxury/50 text-[13px]">
              {filtered.map((enq) => (
                <tr key={enq.id} className="hover:bg-ivory/60">
                  <td className="py-3.5 px-3">
                    <div className="font-semibold text-charcoal">{enq.couple}</div>
                    <div className="text-[11px] text-warm-grey">{enq.id} · {enq.city} · via {enq.source}</div>
                  </td>
                  <td className="py-3.5 px-3 text-warm-grey">{enq.weddingDate}</td>
                  <td className="py-3.5 px-3">
                    <div className="font-semibold text-charcoal">{enq.budget}</div>
                    <div className="text-[11px] text-warm-grey">{enq.packageInterest}</div>
                  </td>
                  <td className="py-3.5 px-3">
                    <select
                      value={enq.stage}
                      onChange={(e) => updateEnquiryStage(enq.id, e.target.value)}
                      className="bg-ivory border border-border-luxury rounded px-2 py-1 text-[12px] font-medium text-charcoal focus:outline-none focus:border-gold"
                    >
                      {stages.filter((s) => s !== 'All').map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3.5 px-3 text-right">
                    <div className="inline-flex items-center space-x-2">
                      <a
                        href={`https://wa.me/${enq.phone.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded bg-sage-light text-sage hover:bg-sage/20"
                        title="Message on WhatsApp"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                      </a>
                      {enq.stage !== 'Converted' && (
                        <button
                          onClick={() => {
                            convertEnquiryToBooking(enq);
                            onNavigate('clients');
                          }}
                          className="inline-flex items-center space-x-1 px-2.5 py-1 rounded bg-gold-light text-gold-dark hover:bg-gold hover:text-white text-[11px] font-semibold transition-colors"
                        >
                          <span>Convert</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Log New Enquiry" subtitle="Capture a new wedding lead.">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">Couple Names *</label>
              <input required type="text" placeholder="e.g. Riya & Arjun" value={form.couple} onChange={(e) => setForm({ ...form, couple: e.target.value })} className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px]" />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">Phone</label>
              <input type="text" placeholder="+91 98450 00000" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px]" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">City</label>
              <input type="text" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px]" />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">Date</label>
              <input type="text" placeholder="Feb 2027" value={form.weddingDate} onChange={(e) => setForm({ ...form, weddingDate: e.target.value })} className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px]" />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">Source</label>
              <select value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px]">
                <option>Instagram</option>
                <option>Referral</option>
                <option>Website</option>
                <option>WedMeGood</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">Package Interest</label>
              <select value={form.packageInterest} onChange={(e) => setForm({ ...form, packageInterest: e.target.value })} className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px]">
                <option>Essential</option>
                <option>Signature</option>
                <option>Heirloom</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">Est. Budget (₹)</label>
              <input type="number" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px]" />
            </div>
          </div>
          <div className="flex justify-end space-x-2 pt-3 border-t border-border-luxury">
            <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded-md border border-border-luxury text-[13px]">Cancel</button>
            <button type="submit" className="px-5 py-2 rounded-md bg-gold hover:bg-gold-hover text-white text-[13px] font-medium">Save Enquiry</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export function BookingsModule({ onNavigate }) {
  const { clients, showToast } = useStudio();
  const [query, setQuery] = useState('');

  const filtered = clients.filter(
    (c) =>
      c.couple.toLowerCase().includes(query.toLowerCase()) ||
      c.bookingId.toLowerCase().includes(query.toLowerCase())
  );

  const totalValue = clients.reduce((s, c) => s + parseINR(c.value), 0);
  const totalCollected = clients.reduce((s, c) => s + parseINR(c.paid), 0);

  return (
    <div className="space-y-6 pb-12 max-w-[1240px]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-semibold tracking-[0.2em] uppercase text-warm-grey">STORIES IN THE MAKING</div>
          <h1 className="font-serif text-[38px] font-medium text-charcoal leading-tight mt-1">Bookings</h1>
          <p className="text-[14px] text-warm-grey mt-0.5">Confirmed celebrations and committed studio calendars.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => {
              exportToCSV('shootatsight-bookings.csv', filtered);
              showToast(`Exported ${filtered.length} bookings`);
            }}
            className="flex items-center space-x-1.5 bg-surface border border-border-luxury px-3.5 py-2 rounded-md text-[13px] font-medium text-charcoal hover:bg-ivory"
          >
            <Download className="w-3.5 h-3.5 text-warm-grey" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={() => onNavigate('clients')}
            className="flex items-center space-x-1.5 bg-gold hover:bg-gold-hover text-white px-4 py-2 rounded-md text-[13px] font-medium shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Manage in Clients</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle">
          <div className="text-[13px] text-warm-grey">Active bookings</div>
          <div className="text-[26px] font-bold text-charcoal my-1.5">{clients.length}</div>
          <div className="text-[12px] text-warm-grey">{clients.filter((c) => c.statusType === 'confirmed').length} confirmed</div>
        </div>
        <div className="bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle">
          <div className="text-[13px] text-warm-grey">Total booking value</div>
          <div className="text-[26px] font-bold text-charcoal my-1.5">{formatINR(totalValue)}</div>
          <div className="text-[12px] text-warm-grey">Avg {formatINR(Math.round(totalValue / Math.max(1, clients.length)))} per wedding</div>
        </div>
        <div className="bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle">
          <div className="text-[13px] text-warm-grey">Advance collected</div>
          <div className="text-[26px] font-bold text-sage my-1.5">{formatINR(totalCollected)}</div>
          <div className="text-[12px] text-warm-grey">{Math.round((totalCollected / Math.max(1, totalValue)) * 100)}% of pipeline</div>
        </div>
      </div>

      <div className="bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle space-y-4">
        <div className="relative max-w-sm">
          <Search className="w-4 h-4 text-warm-grey absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Filter by couple or booking ID…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-ivory border border-border-luxury rounded-lg pl-9 pr-4 py-2 text-[13px] focus:outline-none focus:border-gold"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border-luxury text-[11px] uppercase tracking-wider text-warm-grey font-semibold">
                <th className="py-2.5 px-3">BOOKING</th>
                <th className="py-2.5 px-3">DATE & VENUE</th>
                <th className="py-2.5 px-3">PACKAGE</th>
                <th className="py-2.5 px-3">PAYMENT PROGRESS</th>
                <th className="py-2.5 px-3 text-right">STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-luxury/50 text-[13px]">
              {filtered.map((c) => {
                const val = parseINR(c.value);
                const paid = parseINR(c.paid);
                const pct = val > 0 ? Math.min(100, Math.round((paid / val) * 100)) : 0;
                return (
                  <tr key={c.id} className="hover:bg-ivory/60">
                    <td className="py-3.5 px-3">
                      <div className="font-semibold text-charcoal">{c.couple}</div>
                      <div className="text-[11px] font-mono text-warm-grey">{c.bookingId}</div>
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="font-medium text-charcoal">{c.weddingDate}</div>
                      <div className="text-[11px] text-warm-grey">{c.venue}</div>
                    </td>
                    <td className="py-3.5 px-3">
                      <span className="text-[12px] bg-ivory px-2 py-0.5 rounded border border-border-luxury font-medium">{c.package}</span>
                    </td>
                    <td className="py-3.5 px-3 w-48">
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className="text-sage font-semibold">{c.paid}</span>
                        <span className="text-warm-grey">{c.value}</span>
                      </div>
                      <div className="w-full h-1.5 bg-border-luxury rounded-full overflow-hidden">
                        <div className="bg-gold h-full rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-right">
                      <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${c.statusType === 'confirmed' ? 'bg-sage-light text-sage' : 'bg-amber-light text-amber'}`}>
                        {c.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function EventsModule({ onNavigate }) {
  const { calendarEvents, addCalendarEvent } = useStudio();
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', date: '2026-11-29', day: 29, type: 'Wedding', venue: '', crew: 'Vikram, Karan' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    addCalendarEvent(form);
    setShowModal(false);
    setForm({ title: '', date: '2026-11-29', day: 29, type: 'Wedding', venue: '', crew: 'Vikram, Karan' });
  };

  return (
    <div className="space-y-6 pb-12 max-w-[1240px]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-semibold tracking-[0.2em] uppercase text-warm-grey">EVERY MOMENT, PLANNED WITH GRACE</div>
          <h1 className="font-serif text-[38px] font-medium text-charcoal leading-tight mt-1">Events</h1>
          <p className="text-[14px] text-warm-grey mt-0.5">Muhurthams, Sangeets, and intimate ceremonies across dates.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button onClick={() => onNavigate('calendar')} className="bg-surface border border-border-luxury px-3.5 py-2 rounded-md text-[13px] font-medium text-charcoal hover:bg-ivory">
            Open Calendar Grid
          </button>
          <button onClick={() => setShowModal(true)} className="flex items-center space-x-1.5 bg-gold hover:bg-gold-hover text-white px-4 py-2 rounded-md text-[13px] font-medium shadow-xs">
            <Plus className="w-4 h-4" />
            <span>Add ceremony</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {calendarEvents.map((ev, idx) => (
          <div key={idx} className="bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle space-y-3 hover:border-gold/50 transition-colors">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-gold-dark bg-gold-light px-2.5 py-0.5 rounded-full border border-gold/30">
                {ev.type}
              </span>
              <span className="text-[12px] font-mono text-warm-grey">{ev.date}</span>
            </div>
            <h3 className="font-serif text-[20px] font-medium text-charcoal leading-snug">{ev.title}</h3>
            <div className="space-y-1.5 text-[12px] text-warm-grey pt-1">
              <div className="flex items-center space-x-2">
                <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                <span>{ev.venue}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-3.5 h-3.5 text-gold shrink-0" />
                <span>Crew: {ev.crew}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-3.5 h-3.5 text-gold shrink-0" />
                <span>Synced to Studio Calendar</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Add Ceremony / Event" subtitle="Automatically syncs with the Studio Calendar.">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">Ceremony Title *</label>
            <input required type="text" placeholder="e.g. Karthik & Diya · Sangeet Night" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px]" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">Day in Nov 2026</label>
              <input type="number" min={1} max={30} value={form.day} onChange={(e) => setForm({ ...form, day: Number(e.target.value), date: `2026-11-${String(e.target.value).padStart(2, '0')}` })} className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px]" />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">Type</label>
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px]">
                <option>Wedding</option>
                <option>Engagement</option>
                <option>Task</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">Venue</label>
              <input type="text" value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })} className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px]" />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">Crew</label>
              <input type="text" value={form.crew} onChange={(e) => setForm({ ...form, crew: e.target.value })} className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px]" />
            </div>
          </div>
          <div className="flex justify-end space-x-2 pt-3 border-t border-border-luxury">
            <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded-md border border-border-luxury text-[13px]">Cancel</button>
            <button type="submit" className="px-5 py-2 rounded-md bg-gold hover:bg-gold-hover text-white text-[13px] font-medium">Save Ceremony</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
