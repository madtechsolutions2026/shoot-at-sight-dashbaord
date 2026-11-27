import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  studioOwner as initialOwner,
  clientsList as initialClients,
  invoicesList as initialInvoices,
  calendarEvents as initialCalendarEvents,
  attentionTasks as initialAttentionTasks,
  quotationsList as initialQuotationsSummary,
} from '../data/mockData';
import { formatINR, parseINR } from '../utils/formatters';

const STORAGE_KEY = 'shootatsight_studio_demo_v1';

const initialEnquiries = [
  {
    id: 'ENQ-041',
    couple: 'Meghna & Siddharth',
    phone: '+91 98455 21098',
    email: 'meghna.siddharth@gmail.com',
    city: 'Bengaluru',
    weddingDate: '18 Jan 2027',
    source: 'Instagram',
    budget: '₹3,50,000',
    packageInterest: 'Signature',
    stage: 'New',
    notes: 'Interested in 2-day coverage at Taj Yeshwantpur + Coorg pre-wedding.',
    createdAt: '2 hours ago',
  },
  {
    id: 'ENQ-040',
    couple: 'Kavya & Pranav',
    phone: '+91 99801 44321',
    email: 'kavya.pranav@outlook.com',
    city: 'Mysuru',
    weddingDate: '06 Feb 2027',
    source: 'Referral',
    budget: '₹4,50,000',
    packageInterest: 'Heirloom',
    stage: 'Call Scheduled',
    notes: 'Referred by Aarav & Meera. Discovery call set for 5:00 PM today.',
    createdAt: 'Yesterday',
  },
  {
    id: 'ENQ-039',
    couple: 'Divya & Rahul',
    phone: '+91 97400 77812',
    email: 'divya.rahul@gmail.com',
    city: 'Goa',
    weddingDate: '22 Feb 2027',
    source: 'Website',
    budget: '₹5,20,000',
    packageInterest: 'Heirloom',
    stage: 'Quote Sent',
    notes: 'Destination beach wedding at W Goa. Drone + 2 cinematographers.',
    createdAt: '3 days ago',
  },
  {
    id: 'ENQ-038',
    couple: 'Tanya & Harsh',
    phone: '+91 98862 11904',
    email: 'tanya.harsh@gmail.com',
    city: 'Bengaluru',
    weddingDate: '12 Dec 2026',
    source: 'Instagram',
    budget: '₹1,80,000',
    packageInterest: 'Essential',
    stage: 'New',
    notes: 'Intimate temple muhurtham + evening reception.',
    createdAt: '4 days ago',
  },
  {
    id: 'ENQ-037',
    couple: 'Anjali & Dev',
    phone: '+91 99160 33219',
    email: 'anjali.dev@yahoo.com',
    city: 'Udaipur',
    weddingDate: '14 Mar 2027',
    source: 'WedMeGood',
    budget: '₹6,00,000',
    packageInterest: 'Heirloom',
    stage: 'Follow-up',
    notes: '3-day palace wedding. Requested sample documentary film link.',
    createdAt: '5 days ago',
  },
  {
    id: 'ENQ-036',
    couple: 'Shreya & Nikhil',
    phone: '+91 98451 66780',
    email: 'shreya.nikhil@gmail.com',
    city: 'Bengaluru',
    weddingDate: '29 Jan 2027',
    source: 'Referral',
    budget: '₹2,90,000',
    packageInterest: 'Signature',
    stage: 'New',
    notes: 'Sangeet + Muhurtham at ITC Gardenia.',
    createdAt: '1 week ago',
  },
];

const initialExpenses = [
  { id: 'EXP-101', title: 'Freelance Cinematographer Payout (Karan)', category: 'Crew Payout', date: '18 Nov 2026', amount: 45000, bookingId: 'BK-0261', status: 'Paid' },
  { id: 'EXP-102', title: 'Leather Flush Mount Album Lab Order (2x)', category: 'Album & Print', date: '15 Nov 2026', amount: 38000, bookingId: 'BK-0262', status: 'Paid' },
  { id: 'EXP-103', title: 'Sony FX3 & GM Lens Rental Backup', category: 'Equipment', date: '12 Nov 2026', amount: 24500, bookingId: 'BK-0261', status: 'Paid' },
  { id: 'EXP-104', title: 'Mysuru Crew Travel & Accommodation', category: 'Travel & Stay', date: '10 Nov 2026', amount: 32000, bookingId: 'BK-0263', status: 'Pending' },
  { id: 'EXP-105', title: 'Drone Operator Retainer (Rahul)', category: 'Crew Payout', date: '08 Nov 2026', amount: 28000, bookingId: 'BK-0263', status: 'Paid' },
  { id: 'EXP-106', title: 'Cloud Gallery & SSD Archival Storage', category: 'Studio Ops', date: '02 Nov 2026', amount: 18500, bookingId: 'General', status: 'Paid' },
];

const initialCrewMembers = [
  { id: 'CR-01', name: 'Vikram Menon', role: 'Lead Candid Photographer', type: 'Full-time', phone: '+91 98450 11101', activeAssignments: 4, status: 'On Shoot' },
  { id: 'CR-02', name: 'Karan Kapoor', role: 'Director of Cinematography', type: 'Full-time', phone: '+91 98450 11102', activeAssignments: 3, status: 'Available' },
  { id: 'CR-03', name: 'Arjun Rao', role: 'Traditional & Editorial Photographer', type: 'Full-time', phone: '+91 98450 11103', activeAssignments: 3, status: 'Available' },
  { id: 'CR-04', name: 'Siddharth Verma', role: 'Senior Cinematographer', type: 'Full-time', phone: '+91 98450 11104', activeAssignments: 2, status: 'Editing' },
  { id: 'CR-05', name: 'Rahul Nair', role: 'Licensed Drone Pilot', type: 'Freelancer', phone: '+91 98450 11105', activeAssignments: 2, status: 'Available' },
  { id: 'CR-06', name: 'Meenakshi Iyer', role: 'Lead Colorist & Film Editor', type: 'Full-time', phone: '+91 98450 11106', activeAssignments: 5, status: 'Editing' },
];

const initialStudioTasks = [
  ...initialAttentionTasks.map((t) => ({ ...t, assignee: 'Pavithra', due: 'Today', priority: 'High' })),
  { id: 4, title: 'Color-grade 150 sneak-peek photos for Aarav & Meera', subtitle: '5-day SLA · Due 26 Nov', done: false, type: 'editing', assignee: 'Meenakshi Iyer', due: '26 Nov', priority: 'High' },
  { id: 5, title: 'Ship 2 flush-mount albums to Rohan & Ananya', subtitle: 'Lab dispatch ready · Taj West End', done: true, type: 'delivery', assignee: 'Arjun Rao', due: 'Completed', priority: 'Medium' },
  { id: 6, title: 'Prepare Sony FX3 + Drone kit for Mysuru royal wedding', subtitle: 'BK-0263 · Lalitha Mahal Palace', done: false, type: 'gear', assignee: 'Karan Kapoor', due: '27 Nov', priority: 'High' },
];

const initialNotifications = [
  { id: 'N-1', title: 'New Instagram enquiry from Meghna & Siddharth', time: '2h ago', unread: true, targetTab: 'enquiries' },
  { id: 'N-2', title: 'Invoice INV-0263 (₹1,26,000) is overdue for Karthik & Diya', time: '5h ago', unread: true, targetTab: 'invoices' },
  { id: 'N-3', title: 'Quotation QT-0184 viewed by Nisha & Aditya', time: '1d ago', unread: false, targetTab: 'quotations' },
  { id: 'N-4', title: 'Aarav & Meera wedding coverage starts 21 Nov', time: '2d ago', unread: false, targetTab: 'calendar' },
];

const initialQuotationProposals = [
  {
    id: 'QT-2026-SK',
    couple: 'Suhana & Kamal',
    tagline: 'A shared story, before it becomes a lifetime…',
    location: 'Vijayawada, Andhra Pradesh',
    eventDates: '11th December 2026 & March 2027',
    totalPackage: 333000,
    status: 'Draft',
    events: [
      { act: 'ACT I', name: 'The Engagement Celebration', date: '11th December 2026', venue: 'Vijayawada', candidPhotographer: 1, cinematography: 1, traditionalVideographer: 1, traditionalPhotographer: 1, notes: 'Full ceremony coverage & sunset twilight couple portraits' },
      { act: 'ACT II', name: "Haldi at Bride's House", date: 'March 2027', venue: "Bride's Residence", candidPhotographer: 1, cinematography: 1, traditionalVideographer: 0, traditionalPhotographer: 0, notes: 'Intimate family rituals, vibrant floral moments & candid portraits' },
      { act: 'ACT III', name: "Haldi at Groom's House", date: 'March 2027', venue: "Groom's Residence", candidPhotographer: 1, cinematography: 1, traditionalVideographer: 0, traditionalPhotographer: 0, notes: 'Candid morning celebrations & groom preparation storytelling' },
      { act: 'ACT IV', name: 'The Grand Reception', date: 'March 2027', venue: 'Grand Convention Center, Vijayawada', candidPhotographer: 1, cinematography: 1, traditionalVideographer: 1, traditionalPhotographer: 1, notes: 'Stage coverage, guest greetings, couple grand entry & LED wall feed' },
      { act: 'ACT V', name: 'The Wedding (Muhurtham)', date: 'March 2027', venue: 'Royal Kalyana Mandapam, Vijayawada', candidPhotographer: 1, cinematography: 1, traditionalVideographer: 1, traditionalPhotographer: 1, notes: 'Traditional rituals, mangalsutra ceremony, drone aerials & family portraits' },
    ],
    teamCount: [
      { role: 'Lead Candid Photographer', count: 1, desc: 'Editorial couple & emotional moments' },
      { role: 'Director of Cinematography', count: 1, desc: '4K cinematic film & gimbal motion' },
      { role: 'Traditional Photographer', count: 1, desc: 'Stage coverage & family group archives' },
      { role: 'Traditional Videographer', count: 1, desc: 'Complete event documentation' },
      { role: 'Production Assistant', count: 1, desc: 'Lighting setups & backup storage sync' },
      { role: 'Show Director', count: 1, desc: 'On-ground ceremony coordination' },
    ],
    deliverables: [
      { title: 'Immediate Sneak-Peek Gallery', time: '5–6 Working Days', desc: 'Best 150 high-res color-corrected editorial images, ready to share with family & social media.' },
      { title: 'Master High-Resolution Image Archive', time: '40–60 Working Days', desc: 'Complete curated set of 800–1,200 color-graded photos in full print resolution.' },
      { title: 'Cinematic Highlight Movie', time: '60–70 Working Days', desc: 'A stylized 2–6 minute 4K cinematic film capturing the raw emotion, laughter, and essence.' },
      { title: 'Feature-Length Documentary Film', time: 'Within 100 Working Days', desc: 'Exclusive 30–45 minute cinematic narrative including sacred vows, speeches, and ceremonies.' },
      { title: 'Bespoke Handcrafted Wedding Album', time: 'Included in Package', desc: '1 standardized luxury flush-mount album with lay-flat archival paper and custom cover.' },
      { title: 'Drone Aerial Cinematography', time: 'All Major Events', desc: "Stunning 4K bird's-eye footage of grand venues, entries, and baraat processions." },
      { title: 'Complimentary Cinematic Reels', time: 'Each Event', desc: 'Creative vertical 9:16 reels optimized for Instagram & WhatsApp sharing.' },
      { title: 'LED Wall Feed Provision', time: 'Live Coverage', desc: 'Seamless live camera switching provision for stage backdrop screens.' },
    ],
    ssdRequirement: 'Client to provide a 2/4 TB High-Speed SSD to the team during wedding coverage for raw archive backup.',
  },
  ...initialQuotationsSummary.map((q) => ({
    id: q.id,
    couple: q.client,
    tagline: 'Every detail, remembered in timeless frames…',
    location: q.venue,
    eventDates: q.date,
    totalPackage: parseINR(q.amount),
    status: q.status,
    events: [
      { act: 'ACT I', name: q.events, date: q.date, venue: q.venue, candidPhotographer: 2, cinematography: 2, traditionalVideographer: 1, traditionalPhotographer: 1, notes: 'Complete ceremony & reception coverage with editorial couple portraits.' },
    ],
    teamCount: [
      { role: 'Lead Candid Photographer', count: 1, desc: 'Editorial couple & emotional moments' },
      { role: 'Director of Cinematography', count: 1, desc: '4K cinematic film & gimbal motion' },
      { role: 'Traditional Photographer', count: 1, desc: 'Stage coverage & family group archives' },
    ],
    deliverables: q.deliverables.map((d) => ({ title: d, time: 'Included', desc: 'Curated & color-graded to Shoot @ Sight studio standards.' })),
    ssdRequirement: 'Client to provide a 2 TB High-Speed SSD for raw archive handover.',
  })),
];

function getInitialState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    // ignore storage errors
  }
  return {
    owner: initialOwner,
    clients: initialClients.map((c) => ({ ...c, stage: c.statusType === 'confirmed' ? 5 : 3 })),
    enquiries: initialEnquiries,
    proposals: initialQuotationProposals,
    activeProposalId: 'QT-2026-SK',
    invoices: initialInvoices,
    calendarEvents: initialCalendarEvents,
    expenses: initialExpenses,
    tasks: initialStudioTasks,
    crewMembers: initialCrewMembers,
    notifications: initialNotifications,
    settings: {
      gstRate: 18,
      paymentSplit: '30 - 60 - 10',
      packages: [
        { name: 'Essential', price: 150000, desc: '1-day intimate coverage + 1 album' },
        { name: 'Signature', price: 280000, desc: '2-day coverage + 4K teaser + 2 albums' },
        { name: 'Heirloom', price: 420000, desc: '3-day royal suite + drone + feature film' },
      ],
      autoWhatsAppReminders: true,
      cloudSync: true,
    },
  };
}

const StudioContext = createContext(null);

export function StudioProvider({ children }) {
  const [state, setState] = useState(getInitialState);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // ignore storage quota errors
    }
  }, [state]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 3200 ? null : prev));
    }, 3400);
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  // --- Clients & Bookings ---
  const addClient = useCallback((clientData) => {
    const num = state.clients.length + 101;
    const bookingNum = state.clients.length + 261;
    const totalVal = parseINR(clientData.value);
    const paidVal = parseINR(clientData.paid || 0);
    const balanceVal = Math.max(0, totalVal - paidVal);

    const newClient = {
      id: `CL-0${num}`,
      bookingId: `BK-0${bookingNum}`,
      couple: clientData.couple,
      partnerA: clientData.partnerA || clientData.couple.split('&')[0]?.trim() || '',
      partnerB: clientData.partnerB || clientData.couple.split('&')[1]?.trim() || '',
      phone: clientData.phone || '+91 98450 00000',
      email: clientData.email || 'couple@example.com',
      city: clientData.city || 'Bengaluru',
      weddingDate: clientData.weddingDate || '15 Dec 2026',
      package: clientData.package || 'Signature',
      value: formatINR(totalVal),
      paid: formatINR(paidVal),
      balance: formatINR(balanceVal),
      status: clientData.status || (paidVal > 0 ? 'Confirmed' : 'Advance due'),
      statusType: clientData.status === 'Completed' ? 'completed' : paidVal > 0 ? 'confirmed' : 'warning',
      venue: clientData.venue || 'TBD',
      events: clientData.events?.length ? clientData.events : ['Muhurtham & Reception'],
      crew: clientData.crew?.length ? clientData.crew : ['Vikram (Lead Candid)'],
      notes: clientData.notes || 'Added via Studio Business Suite.',
      stage: paidVal > 0 ? 4 : 2,
    };

    setState((prev) => ({
      ...prev,
      clients: [newClient, ...prev.clients],
      notifications: [
        { id: `N-${Date.now()}`, title: `New booking added: ${newClient.couple} (${newClient.bookingId})`, time: 'Just now', unread: true, targetTab: 'clients' },
        ...prev.notifications,
      ],
    }));
    showToast(`Added ${newClient.couple} (${newClient.bookingId})`);
    return newClient;
  }, [state.clients.length, showToast]);

  const updateClient = useCallback((id, updates) => {
    setState((prev) => ({
      ...prev,
      clients: prev.clients.map((c) => (c.id === id ? { ...c, ...updates } : c)),
    }));
    showToast('Client record updated');
  }, [showToast]);

  // --- Enquiries ---
  const addEnquiry = useCallback((enq) => {
    const newEnq = {
      id: `ENQ-0${42 + state.enquiries.length}`,
      couple: enq.couple,
      phone: enq.phone || '+91 98450 00000',
      email: enq.email || '',
      city: enq.city || 'Bengaluru',
      weddingDate: enq.weddingDate || 'TBD',
      source: enq.source || 'Instagram',
      budget: formatINR(parseINR(enq.budget || 280000)),
      packageInterest: enq.packageInterest || 'Signature',
      stage: 'New',
      notes: enq.notes || '',
      createdAt: 'Just now',
    };
    setState((prev) => ({
      ...prev,
      enquiries: [newEnq, ...prev.enquiries],
      notifications: [
        { id: `N-${Date.now()}`, title: `New enquiry logged: ${newEnq.couple}`, time: 'Just now', unread: true, targetTab: 'enquiries' },
        ...prev.notifications,
      ],
    }));
    showToast(`Enquiry ${newEnq.id} created`);
  }, [state.enquiries.length, showToast]);

  const updateEnquiryStage = useCallback((id, stage) => {
    setState((prev) => ({
      ...prev,
      enquiries: prev.enquiries.map((e) => (e.id === id ? { ...e, stage } : e)),
    }));
    showToast(`Enquiry moved to "${stage}"`);
  }, [showToast]);

  const convertEnquiryToBooking = useCallback((enquiry) => {
    addClient({
      couple: enquiry.couple,
      phone: enquiry.phone,
      email: enquiry.email,
      city: enquiry.city,
      weddingDate: enquiry.weddingDate,
      package: enquiry.packageInterest,
      value: enquiry.budget,
      paid: 0,
      status: 'Confirmed',
      notes: `Converted from ${enquiry.id}. ${enquiry.notes}`,
    });
    setState((prev) => ({
      ...prev,
      enquiries: prev.enquiries.map((e) => (e.id === enquiry.id ? { ...e, stage: 'Converted' } : e)),
    }));
  }, [addClient]);

  // --- Quotations ---
  const setActiveProposalId = useCallback((id) => {
    setState((prev) => ({ ...prev, activeProposalId: id }));
  }, []);

  const updateActiveProposal = useCallback((updates) => {
    setState((prev) => ({
      ...prev,
      proposals: prev.proposals.map((p) =>
        p.id === prev.activeProposalId ? { ...p, ...updates } : p
      ),
    }));
  }, []);

  const createProposal = useCallback((data) => {
    const newId = `QT-2026-${String(state.proposals.length + 1).padStart(2, '0')}`;
    const base = state.proposals[0];
    const newProposal = {
      ...base,
      id: newId,
      couple: data.couple,
      location: data.location || 'Bengaluru, Karnataka',
      eventDates: data.eventDates || 'Feb 2027',
      totalPackage: Number(data.totalPackage) || 300000,
      tagline: data.tagline || 'Every detail, remembered.',
      status: 'Sent',
    };
    setState((prev) => ({
      ...prev,
      proposals: [newProposal, ...prev.proposals],
      activeProposalId: newId,
    }));
    showToast(`Created proposal ${newId} for ${newProposal.couple}`);
  }, [state.proposals, showToast]);

  // --- Invoices ---
  const addInvoice = useCallback((inv) => {
    const newId = `INV-0${264 + state.invoices.length}`;
    const newInv = {
      id: newId,
      bookingId: inv.bookingId || 'BK-0261',
      client: inv.client,
      issueDate: inv.issueDate || '27 Nov 2026',
      dueDate: inv.dueDate || '07 Dec 2026',
      amount: formatINR(parseINR(inv.amount)),
      type: inv.type || 'Milestone Payment',
      status: inv.status || 'Pending',
      statusType: inv.status === 'Paid' ? 'confirmed' : 'danger',
      method: inv.method || 'Bank Transfer / UPI',
    };
    setState((prev) => ({
      ...prev,
      invoices: [newInv, ...prev.invoices],
    }));
    showToast(`Invoice ${newId} created`);
  }, [state.invoices.length, showToast]);

  const markInvoicePaid = useCallback((id, method = 'UPI / Bank Transfer') => {
    setState((prev) => {
      const target = prev.invoices.find((i) => i.id === id);
      if (!target || target.status === 'Paid') return prev;
      const paidAmt = parseINR(target.amount);
      return {
        ...prev,
        invoices: prev.invoices.map((i) =>
          i.id === id ? { ...i, status: 'Paid', statusType: 'confirmed', method } : i
        ),
        clients: prev.clients.map((c) => {
          if (c.couple === target.client || c.bookingId === target.bookingId) {
            const newPaid = parseINR(c.paid) + paidAmt;
            const total = parseINR(c.value);
            const newBal = Math.max(0, total - newPaid);
            return {
              ...c,
              paid: formatINR(newPaid),
              balance: formatINR(newBal),
              status: newBal === 0 ? 'Confirmed' : c.status,
              statusType: 'confirmed',
            };
          }
          return c;
        }),
      };
    });
    showToast(`Invoice ${id} marked as Paid`);
  }, [showToast]);

  // --- Calendar Events ---
  const addCalendarEvent = useCallback((ev) => {
    const dayNum = Number(ev.day) || 25;
    const newEv = {
      id: `CAL-${Date.now()}`,
      date: ev.date || `2026-11-${String(dayNum).padStart(2, '0')}`,
      day: dayNum,
      title: ev.title,
      type: ev.type || 'Wedding',
      venue: ev.venue || 'Bengaluru',
      color: ev.type === 'Engagement' ? '#EBDCD7' : ev.type === 'Task' ? '#D99B52' : '#C5A46D',
      crew: ev.crew || 'Vikram, Karan',
    };
    setState((prev) => ({
      ...prev,
      calendarEvents: [...prev.calendarEvents, newEv],
    }));
    showToast(`Scheduled "${newEv.title}" on ${newEv.date}`);
  }, [showToast]);

  // --- Expenses ---
  const addExpense = useCallback((exp) => {
    const newExp = {
      id: `EXP-${107 + state.expenses.length}`,
      title: exp.title,
      category: exp.category || 'Crew Payout',
      date: exp.date || '27 Nov 2026',
      amount: parseINR(exp.amount),
      bookingId: exp.bookingId || 'General',
      status: exp.status || 'Paid',
    };
    setState((prev) => ({
      ...prev,
      expenses: [newExp, ...prev.expenses],
    }));
    showToast(`Recorded expense ${newExp.id}`);
  }, [state.expenses.length, showToast]);

  // --- Tasks & Crew ---
  const toggleTask = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    }));
  }, []);

  const addTask = useCallback((task) => {
    const newTask = {
      id: Date.now(),
      title: task.title,
      subtitle: task.subtitle || 'Studio operational task',
      done: false,
      type: task.type || 'crew',
      assignee: task.assignee || 'Pavithra',
      due: task.due || 'This week',
      priority: task.priority || 'Medium',
    };
    setState((prev) => ({
      ...prev,
      tasks: [newTask, ...prev.tasks],
    }));
    showToast('Task assigned');
  }, [showToast]);

  const updateCrewStatus = useCallback((id, status) => {
    setState((prev) => ({
      ...prev,
      crewMembers: prev.crewMembers.map((m) => (m.id === id ? { ...m, status } : m)),
    }));
    showToast('Crew availability updated');
  }, [showToast]);

  // --- Settings & Notifications ---
  const updateSettings = useCallback((updates) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...updates },
    }));
    showToast('Studio settings saved');
  }, [showToast]);

  const updateOwner = useCallback((updates) => {
    setState((prev) => ({
      ...prev,
      owner: { ...prev.owner, ...updates },
    }));
    showToast('Studio profile updated');
  }, [showToast]);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, unread: false })),
    }));
  }, []);

  const resetDemoData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(getInitialState());
    showToast('Demo data reset to clean state', 'info');
  }, [showToast]);

  const value = {
    ...state,
    toast,
    showToast,
    dismissToast,
    addClient,
    updateClient,
    addEnquiry,
    updateEnquiryStage,
    convertEnquiryToBooking,
    setActiveProposalId,
    updateActiveProposal,
    createProposal,
    addInvoice,
    markInvoicePaid,
    addCalendarEvent,
    addExpense,
    toggleTask,
    addTask,
    updateCrewStatus,
    updateSettings,
    updateOwner,
    markAllNotificationsRead,
    resetDemoData,
  };

  return <StudioContext.Provider value={value}>{children}</StudioContext.Provider>;
}

export function useStudio() {
  const ctx = useContext(StudioContext);
  if (!ctx) throw new Error('useStudio must be used inside StudioProvider');
  return ctx;
}
