'use client';

import { useState } from 'react';
import {
  UMRAH_PLANS,
  FLIGHT_OPTIONS,
  VISA_OPTIONS,
  HOTEL_OPTIONS,
  MAKKAH_ZIYARAH,
  MADINAH_ZIYARAH,
  TRANSFER_OPTIONS,
} from '@/lib/data';
import { useLanguage } from '@/lib/LanguageContext';

export default function Builder() {
  const { lang } = useLanguage();
  const [step, setStep] = useState(1);

  const [planId, setPlanId] = useState('7d');
  const [adults, setAdults] = useState(1);
  const [childrenCount, setChildrenCount] = useState(0);
  const [infants, setInfants] = useState(0);

  const [flightId, setFlightId] = useState('transit');
  const [businessClass, setBusinessClass] = useState(false);
  const [visaId, setVisaId] = useState('regular_visa');
  const [hotelId, setHotelId] = useState('3star');
  const [catering, setCatering] = useState(false);

  const [makkahZiyarahId, setMakkahZiyarahId] = useState('none');
  const [madinahZiyarahId, setMadinahZiyarahId] = useState('none');
  const [transferId, setTransferId] = useState('none');

  const [fullTimeCar, setFullTimeCar] = useState(false);
  const [carHours, setCarHours] = useState(5);
  const [teamLeader, setTeamLeader] = useState(false);

  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);

  const selectedPlan = UMRAH_PLANS.find((p) => p.id === planId) || UMRAH_PLANS[0];
  const selectedFlight = FLIGHT_OPTIONS.find((f) => f.id === flightId) || FLIGHT_OPTIONS[0];
  const selectedVisa = VISA_OPTIONS.find((v) => v.id === visaId) || VISA_OPTIONS[0];
  const selectedHotel = HOTEL_OPTIONS.find((h) => h.id === hotelId) || HOTEL_OPTIONS[0];
  const selectedMakkah = MAKKAH_ZIYARAH.find((m) => m.id === makkahZiyarahId) || MAKKAH_ZIYARAH[0];
  const selectedMadinah = MADINAH_ZIYARAH.find((m) => m.id === madinahZiyarahId) || MADINAH_ZIYARAH[0];
  const selectedTransfer = TRANSFER_OPTIONS.find((t) => t.id === transferId) || TRANSFER_OPTIONS[0];

  const payingPax = Math.max(1, adults + childrenCount);
  const totalDays = selectedPlan.days;

  const flightCost = (selectedFlight.price + (businessClass ? 50000 : 0)) * payingPax;
  const visaCost = selectedVisa.price * (payingPax + infants);
  const hotelCost = selectedHotel.pricePerNight * selectedPlan.nights * payingPax;
  const cateringCost = catering ? 1400 * totalDays * payingPax : 0;
  const makkahCost = selectedMakkah.price;
  const madinahCost = selectedMadinah.price;
  const transferCost = selectedTransfer.price;
  const carCost = fullTimeCar ? 900 * carHours : 0;
  const leaderCost = teamLeader ? 10000 : 0;

  const grandTotal =
    flightCost +
    visaCost +
    hotelCost +
    cateringCost +
    makkahCost +
    madinahCost +
    transferCost +
    carCost +
    leaderCost;

  const handleFinalSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch('/api/send-umrah-quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...contactForm,
          grandTotal,
          packageDetails: {
            plan: selectedPlan.label[lang],
            adults,
            children: childrenCount,
            infants,
            flight: selectedFlight.label[lang],
            businessClass,
            visa: selectedVisa.label[lang],
            hotel: selectedHotel.label[lang],
            catering: catering ? (lang === 'bn' ? 'হ্যাঁ (৩ বেলা)' : 'Yes (3 Meals)') : 'No',
            makkahZiyarah: selectedMakkah.title[lang],
            madinahZiyarah: selectedMadinah.title[lang],
            transfer: selectedTransfer.label[lang],
            car: fullTimeCar ? `${carHours} hrs` : 'No',
            teamLeader: teamLeader ? 'Yes' : 'No',
          },
        }),
      });

      const result = await res.json();
      if (result.success) {
        setSuccessMsg(true);
      } else {
        alert(lang === 'bn' ? 'ইমেইল পাঠাতে সমস্যা হয়েছে।' : 'Failed to send email.');
      }
    } catch (err) {
      alert(lang === 'bn' ? 'নেটওয়ার্ক ত্রুটি হয়েছে।' : 'Network error occurred.');
    } finally {
      setSubmitting(false);
    }
  };

  const stepTitles =
    lang === 'bn'
      ? [
          'ওমরাহর ধরন',
          'মানুষের সংখ্যা',
          'এয়ার টিকিট',
          'ভিসা',
          'হোটেল',
          'ক্যাটারিং / খাবার',
          'মক্কা জিয়ারাহ',
          'মদিনা জিয়ারাহ',
          'এয়ারপোর্ট ট্রান্সফার',
          'সার্বক্ষণিক গাড়ি',
          'সারাংশ, যোগাযোগ ও সাবমিট',
        ]
      : [
          'Umrah Type',
          'Number of People',
          'Air Ticket',
          'Visa',
          'Hotel',
          'Catering',
          'Makkah Ziyarah',
          'Madinah Ziyarah',
          'Airport Transfer',
          'Full-Time Car',
          'Summary, Contact & Submit',
        ];

  const isFinalStep = step === 11;

  return (
    <section id="builder" className="section-spacer">
      <div className="container">
        <div className="builder-outer-card">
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
                  ? 'ধাপে ধাপে আপনার পছন্দ অনুযায়ী সেবা নির্বাচন করুন; প্যাকেজ মূল্য ও সারাংশ শেষ ধাপে দেখানো হবে'
                  : 'Select your preferred services step by step; pricing summary is shown at the final step'}
              </p>
            </div>
            <div className="step-indicator-text">
              {lang === 'bn' ? `ধাপ ${step} / ১১` : `Step ${step} / 11`} •{' '}
              <strong>{stepTitles[step - 1]}</strong>
            </div>
          </div>

          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${(step / 11) * 100}%` }} />
          </div>

       

          <div className={`builder-main-grid ${!isFinalStep ? 'single-column-builder' : ''}`}>
            <div className="builder-step-box">
              {/* Step 1 */}
              {step === 1 && (
                <div>
                  <h3>{lang === 'bn' ? 'ধাপ ১: ওমরাহর ধরন নির্বাচন করুন' : 'Step 1: Select Umrah Type'}</h3>
                  <div className="option-cards-grid">
                    {UMRAH_PLANS.map((plan) => (
                      <label
                        key={plan.id}
                        className={`select-card ${planId === plan.id ? 'selected' : ''}`}
                        onClick={() => setPlanId(plan.id)}
                      >
                        <input type="radio" checked={planId === plan.id} readOnly />
                        <div>
                          <strong>{plan.label[lang]}</strong>
                          <span>
                            {lang === 'bn' ? `${plan.nights} রাত অবস্থান` : `${plan.nights} nights stay`}
                          </span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2 */}
              {step === 2 && (
                <div>
                  <h3>{lang === 'bn' ? 'ধাপ ২: যাত্রীর সংখ্যা' : 'Step 2: Number of Travelers'}</h3>
                  <div className="counter-grid">
                    <div className="counter-card">
                      <div>
                        <strong>{lang === 'bn' ? 'প্রাপ্তবয়স্ক (Adult)' : 'Adult'}</strong>
                        <span>{lang === 'bn' ? '১২+ বছর' : '12+ years'}</span>
                      </div>
                      <div className="counter-controls">
                        <button type="button" onClick={() => setAdults(Math.max(1, adults - 1))}>-</button>
                        <span>{adults}</span>
                        <button type="button" onClick={() => setAdults(adults + 1)}>+</button>
                      </div>
                    </div>

                    <div className="counter-card">
                      <div>
                        <strong>{lang === 'bn' ? 'শিশু (Child)' : 'Child'}</strong>
                        <span>{lang === 'bn' ? '২–১১ বছর' : '2–11 years'}</span>
                      </div>
                      <div className="counter-controls">
                        <button type="button" onClick={() => setChildrenCount(Math.max(0, childrenCount - 1))}>-</button>
                        <span>{childrenCount}</span>
                        <button type="button" onClick={() => setChildrenCount(childrenCount + 1)}>+</button>
                      </div>
                    </div>

                    <div className="counter-card">
                      <div>
                        <strong>{lang === 'bn' ? 'ইনফ্যান্ট (Infant)' : 'Infant'}</strong>
                        <span>{lang === 'bn' ? '০–২ বছর' : '0–2 years'}</span>
                      </div>
                      <div className="counter-controls">
                        <button type="button" onClick={() => setInfants(Math.max(0, infants - 1))}>-</button>
                        <span>{infants}</span>
                        <button type="button" onClick={() => setInfants(infants + 1)}>+</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3 */}
              {step === 3 && (
                <div>
                  <h3>{lang === 'bn' ? 'ধাপ ৩: এয়ার টিকিট' : 'Step 3: Air Ticket'}</h3>
                  <div className="option-cards-grid">
                    {FLIGHT_OPTIONS.map((f) => (
                      <label
                        key={f.id}
                        className={`select-card ${flightId === f.id ? 'selected' : ''}`}
                        onClick={() => setFlightId(f.id)}
                      >
                        <input type="radio" checked={flightId === f.id} readOnly />
                        <div>
                          <strong>{f.label[lang]}</strong>
                          <span>{f.desc?.[lang] || ''}</span>
                        </div>
                      </label>
                    ))}
                  </div>

                  <label
                    className={`select-card ${businessClass ? 'selected' : ''}`}
                    style={{ marginTop: '14px' }}
                    onClick={() => setBusinessClass(!businessClass)}
                  >
                    <input type="checkbox" checked={businessClass} readOnly />
                    <div>
                      <strong>
                        {lang === 'bn' ? 'বিজনেস ক্লাস আপগ্রেড' : 'Business Class Upgrade'}
                      </strong>
                      <span>
                        {lang === 'bn'
                          ? 'অতিরিক্ত আরাম ও লাউঞ্জ সুবিধা'
                          : 'Priority boarding & lounge access'}
                      </span>
                    </div>
                  </label>
                </div>
              )}

              {/* Step 4 */}
              {step === 4 && (
                <div>
                  <h3>{lang === 'bn' ? 'ধাপ ৪: ভিসা নির্বাচন' : 'Step 4: Visa Option'}</h3>
                  <div className="option-cards-grid">
                    {VISA_OPTIONS.map((v) => (
                      <label
                        key={v.id}
                        className={`select-card ${visaId === v.id ? 'selected' : ''}`}
                        onClick={() => setVisaId(v.id)}
                      >
                        <input type="radio" checked={visaId === v.id} readOnly />
                        <div>
                          <strong>{v.label[lang]}</strong>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 5 */}
              {step === 5 && (
                <div>
                  <h3>{lang === 'bn' ? 'ধাপ ৫: হোটেল ক্যাটাগরি' : 'Step 5: Hotel Category'}</h3>
                  <div className="option-cards-stack">
                    {HOTEL_OPTIONS.map((h) => (
                      <label
                        key={h.id}
                        className={`select-card ${hotelId === h.id ? 'selected' : ''}`}
                        onClick={() => setHotelId(h.id)}
                      >
                        <input type="radio" checked={hotelId === h.id} readOnly />
                        <div>
                          <strong>{h.label[lang]}</strong>
                          <span>{h.desc?.[lang] || ''}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 6 */}
              {step === 6 && (
                <div>
                  <h3>{lang === 'bn' ? 'ধাপ ৬: ক্যাটারিং / খাবার' : 'Step 6: Catering Meals'}</h3>
                  <div className="option-cards-grid">
                    <label className={`select-card ${catering ? 'selected' : ''}`} onClick={() => setCatering(true)}>
                      <input type="radio" checked={catering} readOnly />
                      <div>
                        <strong>{lang === 'bn' ? 'হ্যাঁ (দিনে ৩ বেলা খাবার)' : 'Yes (3 Meals Daily)'}</strong>
                      </div>
                    </label>
                    <label className={`select-card ${!catering ? 'selected' : ''}`} onClick={() => setCatering(false)}>
                      <input type="radio" checked={!catering} readOnly />
                      <div>
                        <strong>{lang === 'bn' ? 'না' : 'No'}</strong>
                      </div>
                    </label>
                  </div>
                </div>
              )}

              {/* Step 7 */}
              {step === 7 && (
                <div>
                  <h3>{lang === 'bn' ? 'ধাপ ৭: মক্কা জিয়ারাহ প্যাকেজ' : 'Step 7: Makkah Ziyarah'}</h3>
                  <div className="option-cards-stack">
                    {MAKKAH_ZIYARAH.map((pkg) => (
                      <label
                        key={pkg.id}
                        className={`select-card ${makkahZiyarahId === pkg.id ? 'selected' : ''}`}
                        onClick={() => setMakkahZiyarahId(pkg.id)}
                      >
                        <input type="radio" checked={makkahZiyarahId === pkg.id} readOnly />
                        <div>
                          <strong>{pkg.title[lang]}</strong>
                          {pkg.places?.[lang]?.length > 0 && (
                            <span>{pkg.places[lang].join(' • ')}</span>
                          )}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 8 */}
              {step === 8 && (
                <div>
                  <h3>{lang === 'bn' ? 'ধাপ ৮: মদিনা জিয়ারাহ প্যাকেজ' : 'Step 8: Madinah Ziyarah'}</h3>
                  <div className="option-cards-stack">
                    {MADINAH_ZIYARAH.map((pkg) => (
                      <label
                        key={pkg.id}
                        className={`select-card ${madinahZiyarahId === pkg.id ? 'selected' : ''}`}
                        onClick={() => setMadinahZiyarahId(pkg.id)}
                      >
                        <input type="radio" checked={madinahZiyarahId === pkg.id} readOnly />
                        <div>
                          <strong>{pkg.title[lang]}</strong>
                          {pkg.places?.[lang]?.length > 0 && (
                            <span>{pkg.places[lang].join(' • ')}</span>
                          )}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 9 */}
              {step === 9 && (
                <div>
                  <h3>{lang === 'bn' ? 'ধাপ ৯: এয়ারপোর্ট ট্রান্সফার' : 'Step 9: Airport Transfer'}</h3>
                  <div className="option-cards-stack">
                    {TRANSFER_OPTIONS.map((t) => (
                      <label
                        key={t.id}
                        className={`select-card ${transferId === t.id ? 'selected' : ''}`}
                        onClick={() => setTransferId(t.id)}
                      >
                        <input type="radio" checked={transferId === t.id} readOnly />
                        <div>
                          <strong>{t.label[lang]}</strong>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 10 */}
              {step === 10 && (
                <div>
                  <h3>
                    {lang === 'bn'
                      ? 'ধাপ ১০: সার্বক্ষণিক গাড়ি ও উমরা টিম লিডার'
                      : 'Step 10: Full-Time Car & Team Leader'}
                  </h3>
                  <div className="option-cards-grid">
                    <label className={`select-card ${fullTimeCar ? 'selected' : ''}`} onClick={() => setFullTimeCar(true)}>
                      <input type="radio" checked={fullTimeCar} readOnly />
                      <div>
                        <strong>{lang === 'bn' ? 'হ্যাঁ, সার্বক্ষণিক গাড়ি' : 'Yes, Full-Time Car'}</strong>
                      </div>
                    </label>
                    <label className={`select-card ${!fullTimeCar ? 'selected' : ''}`} onClick={() => setFullTimeCar(false)}>
                      <input type="radio" checked={!fullTimeCar} readOnly />
                      <div>
                        <strong>{lang === 'bn' ? 'না' : 'No'}</strong>
                      </div>
                    </label>
                  </div>

                  {fullTimeCar && (
                    <div className="counter-card" style={{ marginTop: '14px' }}>
                      <div>
                        <strong>{lang === 'bn' ? 'প্রয়োজনীয় ঘণ্টা' : 'Required Hours'}</strong>
                      </div>
                      <div className="counter-controls">
                        <button type="button" onClick={() => setCarHours(Math.max(1, carHours - 1))}>-</button>
                        <span>{carHours} {lang === 'bn' ? 'ঘণ্টা' : 'hrs'}</span>
                        <button type="button" onClick={() => setCarHours(carHours + 1)}>+</button>
                      </div>
                    </div>
                  )}

                  <label
                    className={`select-card ${teamLeader ? 'selected' : ''}`}
                    style={{ marginTop: '14px' }}
                    onClick={() => setTeamLeader(!teamLeader)}
                  >
                    <input type="checkbox" checked={teamLeader} readOnly />
                    <div>
                      <strong>{lang === 'bn' ? 'উমরা টিম লিডার প্রয়োজন' : 'Umrah Team Leader'}</strong>
                    </div>
                  </label>
                </div>
              )}

              {/* Step 11: Contact Form */}
              {step === 11 && (
                <div>
                  <h3>
                    {lang === 'bn'
                      ? 'ধাপ ১১: আপনার যোগাযোগের তথ্য দিন'
                      : 'Step 11: Enter Your Contact Details'}
                  </h3>
                  {successMsg ? (
                    <div
                      style={{
                        background: '#dcfce7',
                        color: '#166534',
                        padding: '20px',
                        borderRadius: '12px',
                        textAlign: 'center',
                        marginTop: '14px',
                      }}
                    >
                      <h3>
                        ✓{' '}
                        {lang === 'bn'
                          ? 'রিকোয়েস্ট সফলভাবে জমা হয়েছে!'
                          : 'Request Submitted Successfully!'}
                      </h3>
                      <p style={{ marginTop: '6px' }}>
                        {lang === 'bn'
                          ? 'আপনার প্যাকেজ সারাংশ ইমেইলে পাঠানো হয়েছে।'
                          : 'Your package summary has been sent to your email.'}
                      </p>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleFinalSubmit}
                      style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '14px' }}
                    >
                      <input
                        type="text"
                        required
                        placeholder={lang === 'bn' ? 'পূর্ণ নাম *' : 'Full Name *'}
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                      />
                      <input
                        type="tel"
                        required
                        placeholder={lang === 'bn' ? 'মোবাইল / হোয়াটসঅ্যাপ নম্বর *' : 'Mobile / WhatsApp *'}
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                        style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                      />
                      <input
                        type="email"
                        required
                        placeholder={lang === 'bn' ? 'ইমেইল ঠিকানা *' : 'Email Address *'}
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                      />
                      <input
                        type="text"
                        placeholder={lang === 'bn' ? 'বর্তমান ঠিকানা (ঐচ্ছিক)' : 'Address (Optional)'}
                        value={contactForm.address}
                        onChange={(e) => setContactForm({ ...contactForm, address: e.target.value })}
                        style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                      />
                      <button
                        type="submit"
                        disabled={submitting}
                        style={{
                          background: '#25d366',
                          color: '#fff',
                          border: 'none',
                          padding: '12px',
                          borderRadius: '8px',
                          fontWeight: 800,
                          cursor: 'pointer',
                          marginTop: '6px',
                        }}
                      >
                        {submitting
                          ? lang === 'bn'
                            ? 'পাঠানো হচ্ছে...'
                            : 'Sending...'
                          : lang === 'bn'
                          ? 'প্যাকেজ রিকোয়েস্ট পাঠান ✓'
                          : 'Confirm Request & Send Summary ✓'}
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="step-footer-actions">
                <button
                  type="button"
                  className="btn-prev"
                  onClick={() => setStep(Math.max(1, step - 1))}
                  disabled={step === 1}
                >
                  ← {lang === 'bn' ? 'পূর্ববর্তী' : 'Previous'}
                </button>

                {step < 11 ? (
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    {step === 10 && (
                      <button
                        type="button"
                        className="btn-next"
                        onClick={() => setStep(11)}
                      >
                        {lang === 'bn' ? 'প্রাইজ সামারি ও তথ্য দেখুন →' : 'View Pricing Summary & Finish →'}
                      </button>
                    )}
                    {step < 10 && (
                      <button
                        type="button"
                        className="btn-next"
                        onClick={() => setStep(step + 1)}
                      >
                        {lang === 'bn' ? 'পরবর্তী' : 'Next'} →
                      </button>
                    )}
                  </div>
                ) : (
                  <button
                    type="button"
                    className="btn-prev"
                    onClick={() => setStep(10)}
                  >
                    {lang === 'bn' ? 'অপশন পরিবর্তন করুন' : 'Edit Options'}
                  </button>
                )}
              </div>
            </div>

            {/* Pricing Summary is shown ONLY at the end (Step 11) */}
            {isFinalStep && (
              <div className="live-summary-card">
                <div>
                  <div className="live-tag">
                    {lang === 'bn' ? 'প্যাকেজ প্রাইস সামারি' : 'PACKAGE PRICING SUMMARY'}
                  </div>
                  <h3>{lang === 'bn' ? 'আপনার নির্বাচিত প্যাকেজ' : 'Your Selected Package'}</h3>

                  <div className="summary-lines">
                    <div className="s-line">
                      <span>{lang === 'bn' ? 'পরিকল্পনা' : 'Plan'}</span>
                      <strong>{selectedPlan.label[lang]}</strong>
                    </div>
                    <div className="s-line">
                      <span>{lang === 'bn' ? 'যাত্রী সংখ্যা' : 'Travelers'}</span>
                      <strong>
                        {adults} {lang === 'bn' ? 'প্রাপ্তবয়স্ক' : 'Adult'}
                        {childrenCount > 0 ? `, ${childrenCount} ${lang === 'bn' ? 'শিশু' : 'Child'}` : ''}
                        {infants > 0 ? `, ${infants} ${lang === 'bn' ? 'ইনফ্যান্ট' : 'Infant'}` : ''}
                      </strong>
                    </div>
                    <div className="s-line">
                      <span>
                        {lang === 'bn' ? 'এয়ার টিকিট' : 'Air Ticket'}
                        {businessClass ? (lang === 'bn' ? ' (বিজনেস)' : ' (Business)') : ''}
                      </span>
                      <strong>৳{flightCost.toLocaleString()}</strong>
                    </div>
                    <div className="s-line">
                      <span>{lang === 'bn' ? 'ভিসা ও ইন্স্যুরেন্স' : 'Visa & Insurance'}</span>
                      <strong>৳{visaCost.toLocaleString()}</strong>
                    </div>
                    <div className="s-line">
                      <span>{selectedHotel.label[lang]}</span>
                      <strong>৳{hotelCost.toLocaleString()}</strong>
                    </div>
                    {cateringCost > 0 && (
                      <div className="s-line">
                        <span>{lang === 'bn' ? 'ক্যাটারিং' : 'Catering'}</span>
                        <strong>৳{cateringCost.toLocaleString()}</strong>
                      </div>
                    )}
                    {makkahCost > 0 && (
                      <div className="s-line">
                        <span>{selectedMakkah.title[lang]}</span>
                        <strong>৳{makkahCost.toLocaleString()}</strong>
                      </div>
                    )}
                    {madinahCost > 0 && (
                      <div className="s-line">
                        <span>{selectedMadinah.title[lang]}</span>
                        <strong>৳{madinahCost.toLocaleString()}</strong>
                      </div>
                    )}
                    {transferCost > 0 && (
                      <div className="s-line">
                        <span>{selectedTransfer.label[lang]}</span>
                        <strong>৳{transferCost.toLocaleString()}</strong>
                      </div>
                    )}
                    {carCost > 0 && (
                      <div className="s-line">
                        <span>
                          {lang === 'bn' ? `সার্বক্ষণিক গাড়ি (${carHours} ঘণ্টা)` : `Full-Time Car (${carHours} hrs)`}
                        </span>
                        <strong>৳{carCost.toLocaleString()}</strong>
                      </div>
                    )}
                    {leaderCost > 0 && (
                      <div className="s-line">
                        <span>{lang === 'bn' ? 'উমরা টিম লিডার' : 'Team Leader'}</span>
                        <strong>৳{leaderCost.toLocaleString()}</strong>
                      </div>
                    )}
                  </div>

                  <div className="grand-total-box">
                    <span>{lang === 'bn' ? 'সর্বমোট' : 'Grand Total'}</span>
                    <strong>৳{grandTotal.toLocaleString()}</strong>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}