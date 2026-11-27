import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Calendar as CalIcon,
  MapPin,
  Users,
} from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import Modal from '../components/ui/Modal';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export default function CalendarView() {
  const { calendarEvents, addCalendarEvent } = useStudio();
  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState(10); // 0-indexed: 10 = November
  const [selectedDay, setSelectedDay] = useState(21);
  const [activeCategory, setActiveCategory] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);

  const [form, setForm] = useState({
    title: '',
    type: 'Wedding',
    venue: '',
    crew: 'Vikram, Karan',
    day: 21,
  });

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstWeekday = new Date(year, month, 1).getDay(); // 0=Sun
  const leadingBlanks = Array.from({ length: firstWeekday }, (_, i) => i);
  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const monthStr = `${year}-${String(month + 1).padStart(2, '0')}`;

  const filteredEvents = calendarEvents.filter((ev) => {
    const matchesMonth = ev.date.startsWith(monthStr);
    const matchesCat = activeCategory === 'All' || ev.type === activeCategory;
    return matchesMonth && matchesCat;
  });

  const selectedDayEvents = filteredEvents.filter((e) => e.day === selectedDay);

  const handlePrevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear((y) => y - 1);
    } else {
      setMonth((m) => m - 1);
    }
    setSelectedDay(1);
  };

  const handleNextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear((y) => y + 1);
    } else {
      setMonth((m) => m + 1);
    }
    setSelectedDay(1);
  };

  const handleToday = () => {
    setYear(2026);
    setMonth(10);
    setSelectedDay(27);
  };

  const openAddForDay = (dayNum) => {
    setForm({
      title: '',
      type: 'Wedding',
      venue: '',
      crew: 'Vikram, Karan',
      day: dayNum || selectedDay,
    });
    setShowAddModal(true);
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const d = Math.min(Math.max(1, Number(form.day) || selectedDay), daysInMonth);
    addCalendarEvent({
      title: form.title,
      type: form.type,
      venue: form.venue || 'Bengaluru',
      crew: form.crew || 'Vikram, Karan',
      day: d,
      date: `${monthStr}-${String(d).padStart(2, '0')}`,
    });
    setSelectedDay(d);
    setShowAddModal(false);
  };

  const categories = [
    { key: 'Wedding', label: 'Wedding Ceremonies', dot: 'bg-gold', count: calendarEvents.filter((e) => e.type === 'Wedding').length },
    { key: 'Engagement', label: 'Pre-Wedding / Engagement', dot: 'bg-blush border border-charcoal/20', count: calendarEvents.filter((e) => e.type === 'Engagement').length },
    { key: 'Task', label: 'Client Consultations & Tasks', dot: 'bg-amber', count: calendarEvents.filter((e) => e.type === 'Task').length },
  ];

  return (
    <div className="space-y-6 pb-12 max-w-[1240px]">
      {/* 1. Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-semibold tracking-[0.2em] uppercase text-warm-grey">
            A LITTLE SPACE FOR EVERY STORY
          </div>
          <h1 className="font-serif text-[38px] font-medium text-charcoal leading-tight mt-1">
            Calendar
          </h1>
          <p className="text-[14px] text-warm-grey mt-0.5">
            Your celebrations, conversations, and creative deadlines.
          </p>
        </div>

        <button
          onClick={() => openAddForDay(selectedDay)}
          className="flex items-center space-x-1.5 bg-gold hover:bg-gold-hover text-white px-4 py-2 rounded-md text-[13px] font-medium transition-colors shadow-xs"
        >
          <Plus className="w-4 h-4" />
          <span>Add event</span>
        </button>
      </div>

      {/* 2. Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Interactive Month Calendar */}
        <div className="lg:col-span-8 bg-surface border border-border-luxury rounded-[10px] p-6 shadow-subtle space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-border-luxury">
            <h2 className="font-serif text-[22px] font-medium text-charcoal">
              {MONTH_NAMES[month]} {year}
            </h2>

            <div className="flex items-center space-x-2">
              <button
                onClick={handlePrevMonth}
                className="p-1.5 rounded-md hover:bg-ivory border border-border-luxury text-warm-grey hover:text-charcoal transition-colors"
                title="Previous month"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleToday}
                className="px-2.5 py-1 text-[12px] font-medium border border-border-luxury rounded-md bg-ivory hover:bg-gold-light/50 text-charcoal transition-colors"
              >
                Today
              </button>
              <button
                onClick={handleNextMonth}
                className="p-1.5 rounded-md hover:bg-ivory border border-border-luxury text-warm-grey hover:text-charcoal transition-colors"
                title="Next month"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-warm-grey uppercase tracking-wider py-1">
            <span>Sun</span>
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {leadingBlanks.map((b) => (
              <div key={`blank-${b}`} className="min-h-[78px] rounded-lg bg-ivory/30" />
            ))}
            {daysArray.map((d) => {
              const eventsOnDay = filteredEvents.filter((e) => e.day === d);
              const isSelected = selectedDay === d;
              const isToday = year === 2026 && month === 10 && d === 27;

              return (
                <div
                  key={d}
                  onClick={() => setSelectedDay(d)}
                  className={`min-h-[78px] p-2 rounded-lg border text-left cursor-pointer transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'border-gold bg-gold-light/40 shadow-xs ring-1 ring-gold'
                      : eventsOnDay.length > 0
                      ? 'bg-ivory border-border-luxury hover:border-gold/50'
                      : 'bg-surface border-border-luxury/60 hover:bg-ivory/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-[12px] font-semibold ${isSelected ? 'text-gold-dark' : 'text-charcoal'}`}>
                      {d}
                    </span>
                    {isToday && (
                      <span className="text-[9px] bg-charcoal text-white px-1 py-0.2 rounded font-medium">
                        Today
                      </span>
                    )}
                  </div>

                  {eventsOnDay.length > 0 && (
                    <div className="mt-1 space-y-0.5">
                      {eventsOnDay.slice(0, 2).map((ev, i) => (
                        <div
                          key={i}
                          className="text-[10px] font-semibold truncate text-charcoal px-1.5 py-0.5 rounded bg-white border border-border-luxury"
                        >
                          {ev.title.split('·')[0]}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Selected Day Agenda & Filters */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-border-luxury">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-warm-grey font-semibold">
                  Selected Date Agenda
                </div>
                <h3 className="font-serif text-[20px] font-medium text-charcoal">
                  {selectedDay} {MONTH_NAMES[month]} {year}
                </h3>
              </div>
              <CalIcon className="w-4 h-4 text-gold" />
            </div>

            {selectedDayEvents.length > 0 ? (
              <div className="space-y-3">
                {selectedDayEvents.map((ev, idx) => (
                  <div key={idx} className="p-4 rounded-lg bg-ivory border border-border-luxury space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-gold-dark bg-gold-light px-2 py-0.5 rounded border border-gold/30">
                        {ev.type}
                      </span>
                      <span className="text-[11px] text-warm-grey">Full Day</span>
                    </div>

                    <div className="font-serif text-[18px] font-medium text-charcoal leading-snug">
                      {ev.title}
                    </div>

                    <div className="space-y-1.5 text-[12px] text-warm-grey pt-1">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                        <span>{ev.venue}</span>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Users className="w-3.5 h-3.5 text-gold shrink-0" />
                        <span>Crew: {ev.crew}</span>
                      </div>
                    </div>
                  </div>
                ))}
                <button
                  onClick={() => openAddForDay(selectedDay)}
                  className="w-full py-2 text-[12px] font-medium text-gold-dark hover:bg-ivory rounded-md border border-dashed border-gold/50 transition-colors"
                >
                  + Add another event on {selectedDay} {MONTH_NAMES[month].slice(0, 3)}
                </button>
              </div>
            ) : (
              <div className="p-6 rounded-lg bg-ivory/60 border border-dashed border-border-luxury text-center text-warm-grey text-[13px]">
                No wedding events booked for {selectedDay} {MONTH_NAMES[month].slice(0, 3)}.
                <button
                  onClick={() => openAddForDay(selectedDay)}
                  className="block mx-auto mt-2 text-[12px] font-medium text-gold hover:underline"
                >
                  + Schedule shoot
                </button>
              </div>
            )}
          </div>

          {/* Category Legend & Filters */}
          <div className="bg-surface border border-border-luxury rounded-[10px] p-5 shadow-subtle space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-[12px] font-semibold text-charcoal uppercase tracking-wider">
                Filter by Category
              </div>
              {activeCategory !== 'All' && (
                <button
                  onClick={() => setActiveCategory('All')}
                  className="text-[11px] text-gold-dark hover:underline"
                >
                  Show all
                </button>
              )}
            </div>

            <div className="space-y-1.5 text-[12px]">
              {categories.map((cat) => {
                const isActive = activeCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    onClick={() => setActiveCategory(isActive ? 'All' : cat.key)}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-md transition-colors ${
                      isActive ? 'bg-gold-light/60 font-semibold' : 'hover:bg-ivory'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${cat.dot}`}></span>
                      <span className="text-charcoal font-medium">{cat.label}</span>
                    </div>
                    <span className="text-warm-grey text-[11px]">{cat.count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Add Calendar Event Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Schedule Studio Event"
        subtitle={`Adding to ${MONTH_NAMES[month]} ${year}`}
      >
        <form onSubmit={handleAddSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">
              Event / Couple Title *
            </label>
            <input
              required
              type="text"
              placeholder="e.g. Meghna & Siddharth · Pre-Wedding Shoot"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px] focus:outline-none focus:border-gold"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">
                Day of {MONTH_NAMES[month]}
              </label>
              <input
                type="number"
                min={1}
                max={daysInMonth}
                value={form.day}
                onChange={(e) => setForm({ ...form, day: e.target.value })}
                className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px] focus:outline-none focus:border-gold"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">
                Category
              </label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px]"
              >
                <option value="Wedding">Wedding</option>
                <option value="Engagement">Engagement</option>
                <option value="Task">Task / Consultation</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">Venue</label>
              <input
                type="text"
                placeholder="e.g. Nandi Hills"
                value={form.venue}
                onChange={(e) => setForm({ ...form, venue: e.target.value })}
                className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px] focus:outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-warm-grey uppercase mb-1">Assigned Crew</label>
              <input
                type="text"
                value={form.crew}
                onChange={(e) => setForm({ ...form, crew: e.target.value })}
                className="w-full bg-ivory border border-border-luxury rounded-lg px-3 py-2 text-[13px] focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-3 border-t border-border-luxury">
            <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 rounded-md border border-border-luxury text-[13px]">
              Cancel
            </button>
            <button type="submit" className="px-5 py-2 rounded-md bg-gold hover:bg-gold-hover text-white text-[13px] font-medium">
              Add to Calendar
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
