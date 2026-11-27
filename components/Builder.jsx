'use client';

import { useState, useMemo } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const DURATIONS = [
  { id: '7d', labelBn: '৭ দিনের পরিকল্পনা', labelEn: '7 Days Plan', descBn: 'সংক্ষিপ্ত ওমরাহ সফর', descEn: 'Short Umrah trip', price: 36000 },
  { id: '10d', labelBn: '১০ দিনের পরিকল্পনা', labelEn: '10 Days Plan', descBn: 'স্ট্যান্ডার্ড ওমরাহ সফর', descEn: 'Standard Umrah trip', price: 45000 },
  { id: '14d', labelBn: '১৪ দিনের পরিকল্পনা', labelEn: '14 Days Plan', descBn: 'পূর্ণাঙ্গ মক্কা ও মদিনা সফর', descEn: 'Complete Makkah & Madinah stay', price: 56000 },
];

const FLIGHTS = [
  { id: 'transit', labelBn: 'ট্রানজিট ফ্লাইট', labelEn: 'Transit Flight', descBn: 'সাশ্রয়ী এয়ারলাইন অপশন', descEn: 'Budget-friendly airline option', price: 85000 },
  { id: 'direct', labelBn: 'ডাইরেক্ট ফ্লাইট', labelEn: 'Direct Flight', descBn: 'সরাসরি ঢাকা – জেদ্দা/মদিনা', descEn: 'Direct Dhaka – Jeddah/Madinah', price: 105000 },
];

const VISAS = [
  { id: 'umrah_ins', labelBn: 'ইন্স্যুরেন্সসহ ওমরাহ ভিসা', labelEn: 'Umrah Visa with Insurance', descBn: 'সৌদি ওমরাহ ভিসা ও হেলথ ইন্স্যুরেন্স', descEn: 'Saudi Umrah visa & health insurance', price: 18000 },
  { id: 'tourist_ins', labelBn: 'ট্যুরিস্ট / মাল্টিপল ভিসা', labelEn: 'Tourist / Multiple Visa', descBn: '১ বছর মেয়াদী ভিসা ও ইন্স্যুরেন্স', descEn: '1-year validity visa & insurance', price: 24000 },
];

const MAKKAH_HOTELS = [
  { id: 'makkah_std', labelBn: 'মক্কা ৩★ স্ট্যান্ডার্ড হোটেল', labelEn: 'Makkah 3★ Standard Hotel', descBn: 'হারাম শরীফ থেকে ৬০০-৮০০ মিটার', descEn: '600-800m from Haram', price: 0 },
  { id: 'makkah_4', labelBn: 'মক্কা ৪★ প্রিমিয়াম হোটেল', labelEn: 'Makkah 4★ Premium Hotel', descBn: 'হারাম শরীফ থেকে ২৫০-৪০০ মিটার', descEn: '250-400m from Haram', price: 14000 },
  { id: 'makkah_5', labelBn: 'মক্কা ৫★ ক্লক টাওয়ার / হারাম ভিউ', labelEn: 'Makkah 5★ Clock Tower / Haram View', descBn: '০ মিটার হারাম চত্বর সংলগ্ন', descEn: '0m adjacent to Haram courtyard', price: 32000 },
];

const MADINAH_HOTELS = [
  { id: 'madinah_std', labelBn: 'মদিনা ৩★ স্ট্যান্ডার্ড হোটেল', labelEn: 'Madinah 3★ Standard Hotel', descBn: 'মসজিদে নববী থেকে ৩০০-৫০০ মিটার', descEn: '300-500m from Masjid an-Nabawi', price: 0 },
  { id: 'madinah_4', labelBn: 'মদিনা ৪★ প্রিমিয়াম হোটেল', labelEn: 'Madinah 4★ Premium Hotel', descBn: 'মসজিদে নববী থেকে ১৫০-২৫০ মিটার', descEn: '150-250m from Masjid an-Nabawi', price: 11000 },
  { id: 'madinah_5', labelBn: 'মদিনা ৫★ মার্কাজিয়া হোটেল', labelEn: 'Madinah 5★ Markazia Hotel', descBn: 'মসজিদে নববীর একদম নিকটে', descEn: 'Steps from Masjid an-Nabawi', price: 24000 },
];

const ROOM_SHARING = [
  { id: 'quad', labelBn: '৪ বেড শেয়ারিং (Quad)', labelEn: 'Quad Sharing (4 Beds)', descBn: 'প্রতি রুমে ৪ জন', descEn: '4 pilgrims per room', price: 0 },
  { id: 'triple', labelBn: '৩ বেড শেয়ারিং (Triple)', labelEn: 'Triple Sharing (3 Beds)', descBn: 'প্রতি রুমে ৩ জন', descEn: '3 pilgrims per room', price: 7000 },
  { id: 'double', labelBn: '২ বেড প্রাইভেট (Double)', labelEn: 'Double Private (2 Beds)', descBn: 'দম্পতি বা পরিবারের জন্য', descEn: 'Ideal for couples or families', price: 16000 },
];

const TRANSPORTS = [
  { id: 'bus', labelBn: 'গ্রুপ এসি বাস ট্রান্সফার', labelEn: 'Group AC Bus Transfer', descBn: 'জেদ্দা – মক্কা – মদিনা এসি বাস', descEn: 'Jeddah – Makkah – Madinah AC bus', price: 0 },
  { id: 'private_car', labelBn: 'প্রাইভেট জিএমসি / কার', labelEn: 'Private GMC / Car', descBn: 'পরিবারের জন্য আলাদা গাড়ি', descEn: 'Dedicated private vehicle', price: 12000 },
  { id: 'haramain_train', labelBn: 'হারামাইন হাই-স্পিড ট্রেন', labelEn: 'Haramain High-Speed Train', descBn: 'মক্কা ↔ মদিনা বুলেট ট্রেন', descEn: 'Makkah ↔ Madinah bullet train', price: 9500 },
];

const MEAL_PLANS = [
  { id: 'no_meal', labelBn: 'খাবার ব্যতীত (Room Only)', labelEn: 'Room Only (No Meals)', descBn: 'নিজস্ব ব্যবস্থাপনায় খাবার', descEn: 'Meals on your own', price: 0 },
  { id: 'breakfast', labelBn: 'সকালের নাশতা (Breakfast)', labelEn: 'Daily Breakfast', descBn: 'হোটেল বুফে ব্রেকফাস্ট', descEn: 'Hotel buffet breakfast', price: 6500 },
  { id: 'full_board', labelBn: 'বাংলাদেশি ৩ বেলা খাবার', labelEn: '3 Bangladeshi Meals Daily', descBn: 'সকাল, দুপুর ও রাতের খাবার', descEn: 'Breakfast, lunch & dinner', price: 14500 },
];

const ZIYARAH_OPTIONS = [
  { id: 'standard_ziyarah', labelBn: 'মক্কা ও মদিনা ঐতিহাসিক জিয়ারাহ', labelEn: 'Makkah & Madinah Historical Ziyarah', descBn: 'গাইডসহ প্রধান জিয়ারাহ স্থানসমূহ', descEn: 'Guided visit to key historical sites', price: 0 },
  { id: 'extended_taif', labelBn: 'তায়েফ ও বদরসহ বিশেষ জিয়ারাহ', labelEn: 'Extended Ziyarah (Taif & Badr)', descBn: 'তায়েফ ও বদর প্রান্তর ভ্রমণ', descEn: 'Includes Taif & Badr excursion', price: 6500 },
];

const GUIDE_OPTIONS = [
  { id: 'group_muallim', labelBn: 'অভিজ্ঞ মুয়াল্লিম ও গ্রুপ গাইড', labelEn: 'Experienced Muallim & Group Guide', descBn: 'ওমরাহ পালনে সার্বক্ষণিক দিকনির্দেশনা', descEn: 'Step-by-step Umrah guidance', price: 0 },
  { id: 'dedicated_muallim', labelBn: 'পার্সোনাল ডেডিকেটেড মুয়াল্লিম', labelEn: 'Personal Dedicated Muallim', descBn: 'আপনার পরিবারের জন্য আলাদা আলেম গাইড', descEn: 'Private scholar guide for your family', price: 15000 },
];

const TOTAL_STEPS = 11;

export default function Builder() {
  const { lang } = useLanguage();
  const [step, setStep] = useState(1);

  const [durationId, setDurationId] = useState('7d');
  const [flightId, setFlightId] = useState('transit');
  const [visaId, setVisaId] = useState('umrah_ins');
  const [makkahHotelId, setMakkahHotelId] = useState('makkah_std');
  const [madinahHotelId, setMadinahHotelId] = useState('madinah_std');
  const [roomId, setRoomId] = useState('quad');
  const [transportId, setTransportId] = useState('bus');
  const [mealId, setMealId] = useState('no_meal');
  const [ziyarahId, setZiyarahId] = useState('standard_ziyarah');
  const [guideId, setGuideId] = useState('group_muallim');

  const [adults, setAdults] = useState(1);

  const [contact, setContact] = useState({
    name: '',
    phone: '',
    email: '',
    travelMonth: '',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const selectedDuration = DURATIONS.find((i) => i.id === durationId) || DURATIONS[0];
  const selectedFlight = FLIGHTS.find((i) => i.id === flightId) || FLIGHTS[0];
  const selectedVisa = VISAS.find((i) => i.id === visaId) || VISAS[0];
  const selectedMakkah = MAKKAH_HOTELS.find((i) => i.id === makkahHotelId) || MAKKAH_HOTELS[0];
  const selectedMadinah = MADINAH_HOTELS.find((i) => i.id === madinahHotelId) || MADINAH_HOTELS[0];
  const selectedRoom = ROOM_SHARING.find((i) => i.id === roomId) || ROOM_SHARING[0];
  const selectedTransport = TRANSPORTS.find((i) => i.id === transportId) || TRANSPORTS[0];
  const selectedMeal = MEAL_PLANS.find((i) => i.id === mealId) || MEAL_PLANS[0];
  const selectedZiyarah = ZIYARAH_OPTIONS.find((i) => i.id === ziyarahId) || ZIYARAH_OPTIONS[0];
  const selectedGuide = GUIDE_OPTIONS.find((i) => i.id === guideId) || GUIDE_OPTIONS[0];

  const { lineItems, perAdultTotal, grandTotal } = useMemo(() => {
    const items = [
      {
        label: lang === 'bn' ? selectedDuration.labelBn : selectedDuration.labelEn,
        amount: selectedDuration.price,
      },
      {
        label: lang === 'bn' ? selectedFlight.labelBn : selectedFlight.labelEn,
        amount: selectedFlight.price,
      },
      {
        label: lang === 'bn' ? selectedVisa.labelBn : selectedVisa.labelEn,
        amount: selectedVisa.price,
      },
      ...(selectedMakkah.price > 0
        ? [{ label: lang === 'bn' ? selectedMakkah.labelBn : selectedMakkah.labelEn, amount: selectedMakkah.price }]
        : []),
      ...(selectedMadinah.price > 0
        ? [{ label: lang === 'bn' ? selectedMadinah.labelBn : selectedMadinah.labelEn, amount: selectedMadinah.price }]
        : []),
      ...(selectedRoom.price > 0
        ? [{ label: lang === 'bn' ? selectedRoom.labelBn : selectedRoom.labelEn, amount: selectedRoom.price }]
        : []),
      ...(selectedTransport.price > 0
        ? [{ label: lang === 'bn' ? selectedTransport.labelBn : selectedTransport.labelEn, amount: selectedTransport.price }]
        : []),
      ...(selectedMeal.price > 0
        ? [{ label: lang === 'bn' ? selectedMeal.labelBn : selectedMeal.labelEn, amount: selectedMeal.price }]
        : []),
      ...(selectedZiyarah.price > 0
        ? [{ label: lang === 'bn' ? selectedZiyarah.labelBn : selectedZiyarah.labelEn, amount: selectedZiyarah.price }]
        : []),
      ...(selectedGuide.price > 0
        ? [{ label: lang === 'bn' ? selectedGuide.labelBn : selectedGuide.labelEn, amount: selectedGuide.price }]
        : []),
    ];

    const singleAdultCost = items.reduce((sum, item) => sum + item.amount, 0);

    return {
      lineItems: items,
      perAdultTotal: singleAdultCost,
      grandTotal: singleAdultCost * adults,
    };
  }, [
    lang,
    selectedDuration,
    selectedFlight,
    selectedVisa,
    selectedMakkah,
    selectedMadinah,
    selectedRoom,
    selectedTransport,
    selectedMeal,
    selectedZiyarah,
    selectedGuide,
    adults,
  ]);

  const formatBDT = (amount) => `৳${Number(amount || 0).toLocaleString('en-US')}`;

  const handleSubmitQuote = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/send-quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contact,
          summary: {
            duration: lang === 'bn' ? selectedDuration.labelBn : selectedDuration.labelEn,
            flight: lang === 'bn' ? selectedFlight.labelBn : selectedFlight.labelEn,
            visa: lang === 'bn' ? selectedVisa.labelBn : selectedVisa.labelEn,
            makkahHotel: lang === 'bn' ? selectedMakkah.labelBn : selectedMakkah.labelEn,
            madinahHotel: lang === 'bn' ? selectedMadinah.labelBn : selectedMadinah.labelEn,
            room: lang === 'bn' ? selectedRoom.labelBn : selectedRoom.labelEn,
            transport: lang === 'bn' ? selectedTransport.labelBn : selectedTransport.labelEn,
            meal: lang === 'bn' ? selectedMeal.labelBn : selectedMeal.labelEn,
            ziyarah: lang === 'bn' ? selectedZiyarah.labelBn : selectedZiyarah.labelEn,
            guide: lang === 'bn' ? selectedGuide.labelBn : selectedGuide.labelEn,
            travelers: `${adults} ${adults > 1 ? 'Adults' : 'Adult'}`,
            perAdultTotal: formatBDT(perAdultTotal),
            grandTotal: formatBDT(grandTotal),
          },
          lang,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to submit package request');
      }

      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        lang === 'bn'
          ? `দুঃখিত, তথ্য পাঠানো যায়নি: ${err.message}`
          : `Failed to send quote request: ${err.message}`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const renderRadioOptions = (options, selectedValue, onSelect) => (
    <div className="option-cards-grid">
      {options.map((opt) => {
        const isSelected = selectedValue === opt.id;
        return (
          <label
            key={opt.id}
            className={`select-card ${isSelected ? 'selected' : ''}`}
            onClick={() => {
              onSelect(opt.id);
              setSubmitted(false);
            }}
          >
            <input
              type="radio"
              checked={isSelected}
              onChange={() => {
                onSelect(opt.id);
                setSubmitted(false);
              }}
            />
            <div>
              <strong>{lang === 'bn' ? opt.labelBn : opt.labelEn}</strong>
              <span>{lang === 'bn' ? opt.descBn : opt.descEn}</span>
            </div>
          </label>
        );
      })}
    </div>
  );

  return (
    <section id="builder" className="section-spacer">
      <div className="container">
        <div className="builder-outer-card">
          {/* Header */}
          <div className="builder-header-top">
            <div>
              <span className="planner-pill">NEXT TAWAF UMRAH PLANNER</span>
              <h2>
                {lang === 'bn'
                  ? 'নিজের মতো করে ওমরাহ প্যাকেজ সাজিয়ে নিন'
                  : 'Customize Your Own Umrah Package'}
              </h2>
              <p>
                {lang === 'bn'
                  ? 'ধাপে ধাপে আপনার পছন্দ অনুযায়ী সেবা নির্বাচন করুন; ডানপাশে লাইভ মূল্য ও সারাংশ দেখুন'
                  : 'Select your preferred services step-by-step and view live pricing on the right'}
              </p>
            </div>

            <div className="step-indicator-text">
              {lang === 'bn'
                ? `ধাপ ${step} / ${TOTAL_STEPS}`
                : `Step ${step} of ${TOTAL_STEPS}`}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${Math.round((step / TOTAL_STEPS) * 100)}%` }}
            />
          </div>

          {/* Main 2-Column Grid: Step Selector (Left) + Live Summary (Right) */}
          <div className="builder-main-grid">
            {/* LEFT: Step-by-step Builder Box */}
            <div className="builder-step-box">
              <div>
                {step === 1 && (
                  <>
                    <h3>
                      {lang === 'bn'
                        ? '১. সফরের সময়কাল নির্বাচন করুন'
                        : '1. Choose Trip Duration'}
                    </h3>
                    {renderRadioOptions(DURATIONS, durationId, setDurationId)}
                  </>
                )}

                {step === 2 && (
                  <>
                    <h3>
                      {lang === 'bn'
                        ? '২. ফ্লাইটের ধরন নির্বাচন করুন'
                        : '2. Select Flight Type'}
                    </h3>
                    {renderRadioOptions(FLIGHTS, flightId, setFlightId)}
                  </>
                )}

                {step === 3 && (
                  <>
                    <h3>
                      {lang === 'bn'
                        ? '৩. ভিসা ও ইন্স্যুরেন্স নির্বাচন করুন'
                        : '3. Select Visa & Insurance'}
                    </h3>
                    {renderRadioOptions(VISAS, visaId, setVisaId)}
                  </>
                )}

                {step === 4 && (
                  <>
                    <h3>
                      {lang === 'bn'
                        ? '৪. মক্কায় হোটেলের মান নির্বাচন করুন'
                        : '4. Choose Makkah Hotel'}
                    </h3>
                    {renderRadioOptions(MAKKAH_HOTELS, makkahHotelId, setMakkahHotelId)}
                  </>
                )}

                {step === 5 && (
                  <>
                    <h3>
                      {lang === 'bn'
                        ? '৫. মদিনায় হোটেলের মান নির্বাচন করুন'
                        : '5. Choose Madinah Hotel'}
                    </h3>
                    {renderRadioOptions(MADINAH_HOTELS, madinahHotelId, setMadinahHotelId)}
                  </>
                )}

                {step === 6 && (
                  <>
                    <h3>
                      {lang === 'bn'
                        ? '৬. রুম শেয়ারিং ধরন নির্বাচন করুন'
                        : '6. Select Room Sharing'}
                    </h3>
                    {renderRadioOptions(ROOM_SHARING, roomId, setRoomId)}
                  </>
                )}

                {step === 7 && (
                  <>
                    <h3>
                      {lang === 'bn'
                        ? '৭. সৌদি আরবে যাতায়াত ব্যবস্থা'
                        : '7. Saudi Local Transport'}
                    </h3>
                    {renderRadioOptions(TRANSPORTS, transportId, setTransportId)}
                  </>
                )}

                {step === 8 && (
                  <>
                    <h3>
                      {lang === 'bn'
                        ? '৮. খাবার প্যাকেজ নির্বাচন করুন'
                        : '8. Select Meal Plan'}
                    </h3>
                    {renderRadioOptions(MEAL_PLANS, mealId, setMealId)}
                  </>
                )}

                {step === 9 && (
                  <>
                    <h3>
                      {lang === 'bn'
                        ? '৯. জিয়ারাহ প্যাকেজ নির্বাচন করুন'
                        : '9. Choose Ziyarah Package'}
                    </h3>
                    {renderRadioOptions(ZIYARAH_OPTIONS, ziyarahId, setZiyarahId)}
                  </>
                )}

                {step === 10 && (
                  <>
                    <h3>
                      {lang === 'bn'
                        ? '১০. মুয়াল্লিম ও যাত্রী সংখ্যা নির্ধারণ করুন'
                        : '10. Muallim Guide & Travelers'}
                    </h3>
                    {renderRadioOptions(GUIDE_OPTIONS, guideId, setGuideId)}

                    <div className="counter-grid">
                      <div className="counter-card">
                        <div>
                          <strong>{lang === 'bn' ? 'যাত্রী সংখ্যা' : 'Travelers'}</strong>
                          <span>{lang === 'bn' ? 'মোট ভ্রমণকারী' : 'Total pilgrims'}</span>
                        </div>
                        <div className="counter-controls">
                          <button type="button" onClick={() => setAdults(Math.max(1, adults - 1))}>
                            −
                          </button>
                          <strong>{adults}</strong>
                          <button type="button" onClick={() => setAdults(adults + 1)}>
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {step === 11 && (
                  <>
                    <h3>
                      {lang === 'bn'
                        ? '১১. আপনার যোগাযোগের তথ্য দিন'
                        : '11. Share Your Contact Details'}
                    </h3>

                    {submitted ? (
                      <div className="portal-success-box">
                        <h4>
                          ✓{' '}
                          {lang === 'bn'
                            ? 'আপনার কাস্টম ওমরাহ প্যাকেজ রিকোয়েস্ট সফলভাবে পাঠানো হয়েছে!'
                            : 'Your Custom Umrah Package Request Has Been Sent!'}
                        </h4>
                        <p>
                          {lang === 'bn'
                            ? 'আমাদের প্রতিনিধি শীঘ্রই আপনার সাথে যোগাযোগ করবেন এবং বিস্তারিত কোটেশন পাঠাবেন।'
                            : 'Our Umrah specialist will contact you shortly with your finalized itinerary and quote.'}
                        </p>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmitQuote} className="builder-final-form">
                        <div className="flight-contact-grid">
                          <div>
                            <label>{lang === 'bn' ? 'আপনার নাম *' : 'Full Name *'}</label>
                            <input
                              type="text"
                              required
                              value={contact.name}
                              onChange={(e) => setContact({ ...contact, name: e.target.value })}
                              placeholder={lang === 'bn' ? 'পূর্ণ নাম লিখুন' : 'Enter full name'}
                            />
                          </div>

                          <div>
                            <label>
                              {lang === 'bn' ? 'ফোন / হোয়াটসঅ্যাপ নম্বর *' : 'Phone / WhatsApp *'}
                            </label>
                            <input
                              type="tel"
                              required
                              value={contact.phone}
                              onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                              placeholder="+880 1XXX-XXXXXX"
                            />
                          </div>

                          <div>
                            <label>{lang === 'bn' ? 'ইমেইল ঠিকানা *' : 'Email Address *'}</label>
                            <input
                              type="email"
                              required
                              value={contact.email}
                              onChange={(e) => setContact({ ...contact, email: e.target.value })}
                              placeholder="you@example.com"
                            />
                          </div>

                          <div>
                            <label>
                              {lang === 'bn' ? 'সম্ভাব্য ভ্রমণের মাস' : 'Preferred Travel Month'}
                            </label>
                            <input
                              type="text"
                              value={contact.travelMonth}
                              onChange={(e) =>
                                setContact({ ...contact, travelMonth: e.target.value })
                              }
                              placeholder={lang === 'bn' ? 'যেমন: ডিসেম্বর ২০২৬' : 'e.g. December 2026'}
                            />
                          </div>
                        </div>

                        {submitError && <div className="portal-error-box">{submitError}</div>}

                        <div style={{ marginTop: '16px' }}>
                          <button
                            type="submit"
                            disabled={submitting}
                            className="summary-finish-btn"
                          >
                            {submitting
                              ? lang === 'bn'
                                ? 'পাঠানো হচ্ছে...'
                                : 'Submitting...'
                              : lang === 'bn'
                              ? 'প্যাকেজ রিকোয়েস্ট পাঠান ✓'
                              : 'Submit Umrah Package Request ✓'}
                          </button>
                        </div>
                      </form>
                    )}
                  </>
                )}
              </div>

              {/* Step Navigation Buttons */}
              <div className="step-footer-actions">
                <button
                  type="button"
                  className="btn-prev"
                  disabled={step === 1}
                  style={{ opacity: step === 1 ? 0.5 : 1 }}
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                >
                  {lang === 'bn' ? '← পূর্ববর্তী ধাপ' : '← Previous'}
                </button>

                {step < TOTAL_STEPS && (
                  <button
                    type="button"
                    className="btn-next"
                    onClick={() => setStep((s) => Math.min(TOTAL_STEPS, s + 1))}
                  >
                    {lang === 'bn' ? 'পরবর্তী ধাপ →' : 'Next Step →'}
                  </button>
                )}
              </div>
            </div>

            {/* RIGHT: Live Price Calculation Summary Card */}
            <aside className="live-summary-card" aria-label="Live Price Calculation">
              <div>
                <span className="live-tag">
                  {lang === 'bn' ? 'লাইভ প্রাইস ক্যালকুলেশন' : 'LIVE PRICE CALCULATION'}
                </span>

                <h3>{lang === 'bn' ? 'আপনার প্যাকেজ' : 'Your Package'}</h3>

                <div className="summary-lines">
                  {lineItems.map((item, idx) => (
                    <div key={idx} className="s-line">
                      <span>{item.label}</span>
                      <strong>{formatBDT(item.amount)}</strong>
                    </div>
                  ))}

                  {adults > 1 && (
                    <div className="s-line summary-traveler-note">
                      <span>
                        {lang === 'bn' ? `যাত্রী সংখ্যা (${adults} জন)` : `Travelers (${adults})`}
                      </span>
                      <strong>×{adults}</strong>
                    </div>
                  )}
                </div>

                <div className="grand-total-box">
                  <span>{lang === 'bn' ? 'সর্বমোট' : 'Total'}</span>
                  <strong>{formatBDT(grandTotal)}</strong>
                </div>
              </div>

              <button
                type="button"
                className="summary-finish-btn"
                onClick={() => setStep(TOTAL_STEPS)}
              >
                {lang === 'bn' ? 'তথ্য দিয়ে শেষ করুন →' : 'Finish with Details →'}
              </button>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}