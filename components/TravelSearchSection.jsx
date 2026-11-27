'use client';

import { useState, useRef, useEffect } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const AIRPORTS = [
  // Bangladesh
  {
    code: 'DAC',
    cityBn: 'ঢাকা',
    cityEn: 'Dhaka',
    countryBn: 'ঢাকা, বাংলাদেশ',
    countryEn: 'Dhaka, Bangladesh',
    airportBn: 'হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর',
    airportEn: 'Hazrat Shahjalal International Airport',
    subBn: 'DAC, হযরত শাহজালাল আন্তর্জাতিক বি...',
    subEn: 'DAC, Hazrat Shahjalal International Ai...',
  },
  {
    code: 'CXB',
    cityBn: 'কক্সবাজার',
    cityEn: "Cox's Bazar",
    countryBn: 'কক্সবাজার, বাংলাদেশ',
    countryEn: "Cox's Bazar, Bangladesh",
    airportBn: 'কক্সবাজার বিমানবন্দর',
    airportEn: "Cox's Bazar Airport",
    subBn: 'CXB, কক্সবাজার বিমানবন্দর',
    subEn: "CXB, Cox's Bazar Airport",
  },
  {
    code: 'CGP',
    cityBn: 'চট্টগ্রাম',
    cityEn: 'Chattogram',
    countryBn: 'চট্টগ্রাম, বাংলাদেশ',
    countryEn: 'Chattogram, Bangladesh',
    airportBn: 'শাহ আমানত আন্তর্জাতিক বিমানবন্দর',
    airportEn: 'Shah Amanat International Airport',
    subBn: 'CGP, শাহ আমানত আন্তর্জাতিক বিমানবন্দর',
    subEn: 'CGP, Shah Amanat International Airport',
  },
  {
    code: 'ZYL',
    cityBn: 'সিলেট',
    cityEn: 'Sylhet',
    countryBn: 'সিলেট, বাংলাদেশ',
    countryEn: 'Sylhet, Bangladesh',
    airportBn: 'ওসমানী আন্তর্জাতিক বিমানবন্দর',
    airportEn: 'Osmani International Airport',
    subBn: 'ZYL, ওসমানী আন্তর্জাতিক বিমানবন্দর',
    subEn: 'ZYL, Osmani International Airport',
  },
  {
    code: 'JSR',
    cityBn: 'যশোর',
    cityEn: 'Jashore',
    countryBn: 'যশোর, বাংলাদেশ',
    countryEn: 'Jashore, Bangladesh',
    airportBn: 'যশোর বিমানবন্দর',
    airportEn: 'Jashore Airport',
    subBn: 'JSR, যশোর বিমানবন্দর',
    subEn: 'JSR, Jashore Airport',
  },
  {
    code: 'RJH',
    cityBn: 'রাজশাহী',
    cityEn: 'Rajshahi',
    countryBn: 'রাজশাহী, বাংলাদেশ',
    countryEn: 'Rajshahi, Bangladesh',
    airportBn: 'শাহ মখদুম বিমানবন্দর',
    airportEn: 'Shah Makhdum Airport',
    subBn: 'RJH, শাহ মখদুম বিমানবন্দর',
    subEn: 'RJH, Shah Makhdum Airport',
  },
  {
    code: 'SPD',
    cityBn: 'সৈয়দপুর',
    cityEn: 'Saidpur',
    countryBn: 'নীলফামারী, বাংলাদেশ',
    countryEn: 'Nilphamari, Bangladesh',
    airportBn: 'সৈয়দপুর বিমানবন্দর',
    airportEn: 'Saidpur Airport',
    subBn: 'SPD, সৈয়দপুর বিমানবন্দর',
    subEn: 'SPD, Saidpur Airport',
  },
  {
    code: 'BZL',
    cityBn: 'বরিশাল',
    cityEn: 'Barishal',
    countryBn: 'বরিশাল, বাংলাদেশ',
    countryEn: 'Barishal, Bangladesh',
    airportBn: 'বরিশাল বিমানবন্দর',
    airportEn: 'Barishal Airport',
    subBn: 'BZL, বরিশাল বিমানবন্দর',
    subEn: 'BZL, Barishal Airport',
  },

  // Saudi Arabia
  {
    code: 'JED',
    cityBn: 'জেদ্দা',
    cityEn: 'Jeddah',
    countryBn: 'জেদ্দা, সৌদি আরব',
    countryEn: 'Jeddah, Saudi Arabia',
    airportBn: 'কিং আব্দুলআজিজ আন্তর্জাতিক বিমানবন্দর',
    airportEn: 'King Abdulaziz International Airport',
    subBn: 'JED, কিং আব্দুলআজিজ আন্তর্জাতিক বি...',
    subEn: 'JED, King Abdulaziz International Ai...',
  },
  {
    code: 'MED',
    cityBn: 'মদিনা',
    cityEn: 'Madinah',
    countryBn: 'মদিনা, সৌদি আরব',
    countryEn: 'Madinah, Saudi Arabia',
    airportBn: 'প্রিন্স মোহাম্মদ বিন আব্দুলআজিজ বিমানবন্দর',
    airportEn: 'Prince Mohammad Bin Abdulaziz Airport',
    subBn: 'MED, প্রিন্স মোহাম্মদ বিন আব্দুলআজিজ',
    subEn: 'MED, Prince Mohammad Bin Abdulaziz',
  },
  {
    code: 'RUH',
    cityBn: 'রিয়াদ',
    cityEn: 'Riyadh',
    countryBn: 'রিয়াদ, সৌদি আরব',
    countryEn: 'Riyadh, Saudi Arabia',
    airportBn: 'কিং খালিদ আন্তর্জাতিক বিমানবন্দর',
    airportEn: 'King Khalid International Airport',
    subBn: 'RUH, কিং খালিদ আন্তর্জাতিক বিমানবন্দর',
    subEn: 'RUH, King Khalid International Airport',
  },
  {
    code: 'DMM',
    cityBn: 'দাম্মাম',
    cityEn: 'Dammam',
    countryBn: 'দাম্মাম, সৌদি আরব',
    countryEn: 'Dammam, Saudi Arabia',
    airportBn: 'কিং ফাহাদ আন্তর্জাতিক বিমানবন্দর',
    airportEn: 'King Fahad International Airport',
    subBn: 'DMM, কিং ফাহাদ আন্তর্জাতিক বিমানবন্দর',
    subEn: 'DMM, King Fahad International Airport',
  },

  // Middle East & Global Hubs
  {
    code: 'DXB',
    cityBn: 'দুবাই',
    cityEn: 'Dubai',
    countryBn: 'দুবাই, সংযুক্ত আরব আমিরাত',
    countryEn: 'Dubai, United Arab Emirates',
    airportBn: 'দুবাই আন্তর্জাতিক বিমানবন্দর',
    airportEn: 'Dubai International Airport',
    subBn: 'DXB, দুবাই আন্তর্জাতিক বিমানবন্দর',
    subEn: 'DXB, Dubai International Airport',
  },
  {
    code: 'AUH',
    cityBn: 'আবুধাবি',
    cityEn: 'Abu Dhabi',
    countryBn: 'আবুধাবি, সংযুক্ত আরব আমিরাত',
    countryEn: 'Abu Dhabi, United Arab Emirates',
    airportBn: 'জায়েদ আন্তর্জাতিক বিমানবন্দর',
    airportEn: 'Zayed International Airport',
    subBn: 'AUH, জায়েদ আন্তর্জাতিক বিমানবন্দর',
    subEn: 'AUH, Zayed International Airport',
  },
  {
    code: 'SHJ',
    cityBn: 'শারজাহ',
    cityEn: 'Sharjah',
    countryBn: 'শারজাহ, সংযুক্ত আরব আমিরাত',
    countryEn: 'Sharjah, United Arab Emirates',
    airportBn: 'শারজাহ আন্তর্জাতিক বিমানবন্দর',
    airportEn: 'Sharjah International Airport',
    subBn: 'SHJ, শারজাহ আন্তর্জাতিক বিমানবন্দর',
    subEn: 'SHJ, Sharjah International Airport',
  },
  {
    code: 'DOH',
    cityBn: 'দোহা',
    cityEn: 'Doha',
    countryBn: 'দোহা, কাতার',
    countryEn: 'Doha, Qatar',
    airportBn: 'হামাদ আন্তর্জাতিক বিমানবন্দর',
    airportEn: 'Hamad International Airport',
    subBn: 'DOH, হামাদ আন্তর্জাতিক বিমানবন্দর',
    subEn: 'DOH, Hamad International Airport',
  },
  {
    code: 'KWI',
    cityBn: 'কুয়েত সিটি',
    cityEn: 'Kuwait City',
    countryBn: 'কুয়েত সিটি, কুয়েত',
    countryEn: 'Kuwait City, Kuwait',
    airportBn: 'কুয়েত আন্তর্জাতিক বিমানবন্দর',
    airportEn: 'Kuwait International Airport',
    subBn: 'KWI, কুয়েত আন্তর্জাতিক বিমানবন্দর',
    subEn: 'KWI, Kuwait International Airport',
  },
  {
    code: 'MCT',
    cityBn: 'মাস্কাট',
    cityEn: 'Muscat',
    countryBn: 'মাস্কাট, ওমান',
    countryEn: 'Muscat, Oman',
    airportBn: 'মাস্কাট আন্তর্জাতিক বিমানবন্দর',
    airportEn: 'Muscat International Airport',
    subBn: 'MCT, মাস্কাট আন্তর্জাতিক বিমানবন্দর',
    subEn: 'MCT, Muscat International Airport',
  },
  {
    code: 'KUL',
    cityBn: 'কুয়ালালামপুর',
    cityEn: 'Kuala Lumpur',
    countryBn: 'কুয়ালালামপুর, মালয়েশিয়া',
    countryEn: 'Kuala Lumpur, Malaysia',
    airportBn: 'কুয়ালালামপুর আন্তর্জাতিক বিমানবন্দর',
    airportEn: 'Kuala Lumpur International Airport',
    subBn: 'KUL, কুয়ালালামপুর আন্তর্জাতিক বি...',
    subEn: 'KUL, Kuala Lumpur International Ai...',
  },
  {
    code: 'SIN',
    cityBn: 'সিঙ্গাপুর',
    cityEn: 'Singapore',
    countryBn: 'সিঙ্গাপুর',
    countryEn: 'Singapore',
    airportBn: 'চাঙ্গি বিমানবন্দর',
    airportEn: 'Singapore Changi Airport',
    subBn: 'SIN, চাঙ্গি বিমানবন্দর',
    subEn: 'SIN, Singapore Changi Airport',
  },
  {
    code: 'BKK',
    cityBn: 'ব্যাংকক',
    cityEn: 'Bangkok',
    countryBn: 'ব্যাংকক, থাইল্যান্ড',
    countryEn: 'Bangkok, Thailand',
    airportBn: 'সুবর্ণভূমি বিমানবন্দর',
    airportEn: 'Suvarnabhumi Airport',
    subBn: 'BKK, সুবর্ণভূমি বিমানবন্দর',
    subEn: 'BKK, Suvarnabhumi Airport',
  },
  {
    code: 'IST',
    cityBn: 'ইস্তাম্বুল',
    cityEn: 'Istanbul',
    countryBn: 'ইস্তাম্বুল, তুরস্ক',
    countryEn: 'Istanbul, Turkey',
    airportBn: 'ইস্তাম্বুল বিমানবন্দর',
    airportEn: 'Istanbul Airport',
    subBn: 'IST, ইস্তাম্বুল বিমানবন্দর',
    subEn: 'IST, Istanbul Airport',
  },
  {
    code: 'LHR',
    cityBn: 'লন্ডন',
    cityEn: 'London',
    countryBn: 'লন্ডন, যুক্তরাজ্য',
    countryEn: 'London, United Kingdom',
    airportBn: 'হিথ্রো বিমানবন্দর',
    airportEn: 'London Heathrow Airport',
    subBn: 'LHR, হিথ্রো বিমানবন্দর',
    subEn: 'LHR, London Heathrow Airport',
  },
  {
    code: 'JFK',
    cityBn: 'নিউ ইয়র্ক',
    cityEn: 'New York',
    countryBn: 'নিউ ইয়র্ক, যুক্তরাষ্ট্র',
    countryEn: 'New York, United States',
    airportBn: 'জন এফ কেনেডি আন্তর্জাতিক বিমানবন্দর',
    airportEn: 'John F. Kennedy International Airport',
    subBn: 'JFK, জন এফ কেনেডি আন্তর্জাতিক বি...',
    subEn: 'JFK, John F. Kennedy International...',
  },
  {
    code: 'YYZ',
    cityBn: 'টরন্টো',
    cityEn: 'Toronto',
    countryBn: 'টরন্টো, কানাডা',
    countryEn: 'Toronto, Canada',
    airportBn: 'টরন্টো পিয়ারসন আন্তর্জাতিক বিমানবন্দর',
    airportEn: 'Toronto Pearson International Airport',
    subBn: 'YYZ, টরন্টো পিয়ারসন আন্তর্জাতিক বি...',
    subEn: 'YYZ, Toronto Pearson International...',
  },
];

const AIRPORT_MAP = AIRPORTS.reduce((acc, item) => {
  acc[item.code] = item;
  return acc;
}, {});

function formatLocalIsoDate(dateObj = new Date()) {
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const day = String(dateObj.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function TravelSearchSection() {
  const { lang } = useLanguage();

  const todayStr = formatLocalIsoDate();

  const searchCardRef = useRef(null);
  const airportSearchInputRef = useRef(null);
  const departInputRef = useRef(null);
  const returnInputRef = useRef(null);

  const [tripType, setTripType] = useState('oneWay');
  const [fromCode, setFromCode] = useState('DAC');
  const [toCode, setToCode] = useState('CXB');

  const [openDropdown, setOpenDropdown] = useState(null);
  const [airportQuery, setAirportQuery] = useState('');
  const [travelerPopoverOpen, setTravelerPopoverOpen] = useState(false);

  const [departDate, setDepartDate] = useState(todayStr);
  const [returnDate, setReturnDate] = useState('');
  const [travelers, setTravelers] = useState(1);
  const [cabinClass, setCabinClass] = useState('Economy');

  const [secondLegTo, setSecondLegTo] = useState('JED');
  const [secondLegDate, setSecondLegDate] = useState(todayStr);

  const [showContactForm, setShowContactForm] = useState(false);
  const [contact, setContact] = useState({
    name: '',
    phone: '',
    email: '',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (searchCardRef.current && !searchCardRef.current.contains(event.target)) {
        setOpenDropdown(null);
        setTravelerPopoverOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    if (openDropdown && airportSearchInputRef.current) {
      airportSearchInputRef.current.focus();
    }
  }, [openDropdown]);

  const toggleAirportDropdown = (field) => {
    setTravelerPopoverOpen(false);
    if (openDropdown === field) {
      setOpenDropdown(null);
      setAirportQuery('');
    } else {
      setOpenDropdown(field);
      setAirportQuery('');
    }
  };

  const selectAirport = (code) => {
    if (openDropdown === 'from') {
      setFromCode(code);
    } else if (openDropdown === 'to') {
      setToCode(code);
    }
    setOpenDropdown(null);
    setAirportQuery('');
    setSubmittedSuccess(false);
  };

  const swapLocations = (e) => {
    e.stopPropagation();
    const prevFrom = fromCode;
    setFromCode(toCode);
    setToCode(prevFrom);
    setSubmittedSuccess(false);
  };

  const openCalendarPicker = (inputRef) => {
    setOpenDropdown(null);
    setTravelerPopoverOpen(false);
    const el = inputRef?.current;
    if (!el) return;
    el.focus();
    if (typeof el.showPicker === 'function') {
      try {
        el.showPicker();
      } catch {
        // Fallback when showPicker is blocked or unsupported
      }
    }
  };

  const handleDepartChange = (e) => {
    const nextDepart = e.target.value;
    if (!nextDepart) return;
    setDepartDate(nextDepart);
    setErrorMsg('');

    if (returnDate && returnDate < nextDepart) {
      setReturnDate(nextDepart);
    }
    if (secondLegDate && secondLegDate < nextDepart) {
      setSecondLegDate(nextDepart);
    }
  };

  const handleReturnChange = (e) => {
    const nextReturn = e.target.value;
    if (!nextReturn) return;
    const minAllowed = departDate || todayStr;
    const clampedReturn = nextReturn < minAllowed ? minAllowed : nextReturn;
    setReturnDate(clampedReturn);
    setErrorMsg('');

    if (clampedReturn && tripType === 'oneWay') {
      setTripType('roundWay');
    }
  };

  const formatReferenceDate = (isoDate) => {
    if (!isoDate) return '';
    const parsed = new Date(`${isoDate}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return isoDate;
    const day = String(parsed.getDate()).padStart(2, '0');
    const month = parsed.toLocaleDateString('en-US', { month: 'short' });
    const year = String(parsed.getFullYear()).slice(-2);
    return `${day} ${month}'${year}`;
  };

  const formatWeekday = (isoDate) => {
    if (!isoDate) return '';
    const parsed = new Date(`${isoDate}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return '';
    return parsed.toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-US', {
      weekday: 'long',
    });
  };

  const fromAirport = AIRPORT_MAP[fromCode] || AIRPORTS[0];
  const toAirport = AIRPORT_MAP[toCode] || AIRPORTS[1];
  const secondToAirport = AIRPORT_MAP[secondLegTo] || AIRPORT_MAP[8];

  const filteredAirports = AIRPORTS.filter((ap) => {
    const q = airportQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      ap.code.toLowerCase().includes(q) ||
      ap.cityEn.toLowerCase().includes(q) ||
      ap.cityBn.toLowerCase().includes(q) ||
      ap.airportEn.toLowerCase().includes(q) ||
      ap.airportBn.toLowerCase().includes(q) ||
      ap.countryEn.toLowerCase().includes(q) ||
      ap.countryBn.toLowerCase().includes(q)
    );
  });

  const getTripTypeLabel = (targetLang) => {
    if (tripType === 'oneWay') return targetLang === 'bn' ? 'ওয়ান ওয়ে' : 'One Way';
    if (tripType === 'roundWay') return targetLang === 'bn' ? 'রাউন্ড ওয়ে' : 'Round Way';
    return targetLang === 'bn' ? 'মাল্টি সিটি' : 'Multi City';
  };

  const handleProceedToContact = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmittedSuccess(false);
    setOpenDropdown(null);
    setTravelerPopoverOpen(false);

    if (!departDate) {
      setErrorMsg(
        lang === 'bn' ? 'অনুগ্রহ করে যাত্রার তারিখ নির্বাচন করুন।' : 'Please select a departure date.'
      );
      return;
    }

    if (tripType === 'roundWay' && !returnDate) {
      setErrorMsg(
        lang === 'bn'
          ? 'রাউন্ড ওয়ে ফ্লাইটের জন্য ফেরার তারিখ নির্বাচন করুন।'
          : 'Please select a return date for Round Way.'
      );
      return;
    }

    if (returnDate && returnDate < departDate) {
      setErrorMsg(
        lang === 'bn'
          ? 'ফেরার তারিখ যাত্রার তারিখের আগে হতে পারবে না।'
          : 'Return date cannot be earlier than departure date.'
      );
      return;
    }

    setShowContactForm(true);
  };

  const handleSendFlightRequest = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);

    const flightData = {
      tripType: getTripTypeLabel('en'),
      tripTypeBn: getTripTypeLabel('bn'),
      from: `${fromAirport.cityEn} (${fromAirport.code})`,
      fromBn: `${fromAirport.cityBn} (${fromAirport.code})`,
      to: `${toAirport.cityEn} (${toAirport.code})`,
      toBn: `${toAirport.cityBn} (${toAirport.code})`,
      departDate,
      returnDate: returnDate || 'N/A',
      secondLeg:
        tripType === 'multiCity'
          ? `${toAirport.cityEn} (${toAirport.code}) → ${secondToAirport.cityEn} (${secondToAirport.code}) on ${secondLegDate}`
          : 'N/A',
      travelers,
      cabinClass,
    };

    try {
      const res = await fetch('/api/send-flight-quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contact,
          flightData,
          lang,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to send request');
      }

      setSubmittedSuccess(true);
    } catch (err) {
      setErrorMsg(
        lang === 'bn'
          ? `ইমেইল পাঠাতে সমস্যা হয়েছে: ${err.message}`
          : `Failed to send request: ${err.message}`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="flight-ticketing"
      className="ref-search-section"
      aria-label="Flight Ticketing"
    >
      <div className="container ref-search-container">
        <div className="ref-tabs-floating">
          <div className="ref-tab-active">
            <span className="ref-tab-icon" aria-hidden="true">
              ✈
            </span>
            <span>{lang === 'bn' ? 'ফ্লাইট' : 'Flight'}</span>
          </div>
        </div>

        <div ref={searchCardRef} className="ref-search-card">
          <form onSubmit={handleProceedToContact} noValidate>
            <div className="ref-trip-row">
              <label className={`ref-radio-item ${tripType === 'oneWay' ? 'is-active' : ''}`}>
                <input
                  type="radio"
                  name="refTripType"
                  checked={tripType === 'oneWay'}
                  onChange={() => {
                    setTripType('oneWay');
                    setSubmittedSuccess(false);
                  }}
                />
                <span>{lang === 'bn' ? 'ওয়ান ওয়ে' : 'One Way'}</span>
              </label>

              <label className={`ref-radio-item ${tripType === 'roundWay' ? 'is-active' : ''}`}>
                <input
                  type="radio"
                  name="refTripType"
                  checked={tripType === 'roundWay'}
                  onChange={() => {
                    setTripType('roundWay');
                    setSubmittedSuccess(false);
                  }}
                />
                <span>{lang === 'bn' ? 'রাউন্ড ওয়ে' : 'Round Way'}</span>
              </label>

              <label className={`ref-radio-item ${tripType === 'multiCity' ? 'is-active' : ''}`}>
                <input
                  type="radio"
                  name="refTripType"
                  checked={tripType === 'multiCity'}
                  onChange={() => {
                    setTripType('multiCity');
                    setSubmittedSuccess(false);
                  }}
                />
                <span>{lang === 'bn' ? 'মাল্টি সিটি' : 'Multi City'}</span>
              </label>
            </div>

            <div className="ref-fields-strip">
              {/* FROM */}
              <div
                className={`ref-box ref-box-from ${openDropdown === 'from' ? 'is-focused' : ''}`}
                onClick={() => toggleAirportDropdown('from')}
              >
                <span className="ref-box-label">{lang === 'bn' ? 'যাত্রা শুরু' : 'FROM'}</span>
                <strong className="ref-box-main">
                  {lang === 'bn' ? fromAirport.cityBn : fromAirport.cityEn}
                </strong>
                <span className="ref-box-sub">
                  {lang === 'bn' ? fromAirport.subBn : fromAirport.subEn}
                </span>

                <button
                  type="button"
                  className="ref-swap-circle"
                  onClick={swapLocations}
                  aria-label="Swap From and To"
                  title={lang === 'bn' ? 'অদলবদল করুন' : 'Swap'}
                >
                  ⇄
                </button>
              </div>

              {/* TO */}
              <div
                className={`ref-box ref-box-to ${openDropdown === 'to' ? 'is-focused' : ''}`}
                onClick={() => toggleAirportDropdown('to')}
              >
                <span className="ref-box-label">{lang === 'bn' ? 'গন্তব্য' : 'TO'}</span>
                <strong className="ref-box-main">
                  {lang === 'bn' ? toAirport.cityBn : toAirport.cityEn}
                </strong>
                <span className="ref-box-sub">
                  {lang === 'bn' ? toAirport.subBn : toAirport.subEn}
                </span>
              </div>

              {/* DEPARTURE + RETURN JOINED DATE GROUP */}
              <div className="ref-dates-group">
                <div
                  className="ref-date-cell"
                  onClick={() => openCalendarPicker(departInputRef)}
                >
                  <span className="ref-box-label">
                    {lang === 'bn' ? 'যাত্রার তারিখ' : 'DEPARTURE DATE'}
                  </span>
                  <strong className="ref-date-display">
                    {departDate ? formatReferenceDate(departDate) : formatReferenceDate(todayStr)}
                  </strong>
                  <span className="ref-box-sub">
                    {departDate ? formatWeekday(departDate) : formatWeekday(todayStr)}
                  </span>
                  <input
                    ref={departInputRef}
                    type="date"
                    aria-label="Departure Date"
                    className="ref-native-date-overlay"
                    value={departDate || todayStr}
                    min={todayStr}
                    onChange={handleDepartChange}
                  />
                </div>

                <div
                  className="ref-date-cell ref-date-cell-return"
                  onClick={() => openCalendarPicker(returnInputRef)}
                >
                  <span className="ref-box-label">
                    {lang === 'bn' ? 'ফেরার তারিখ' : 'RETURN DATE'}
                  </span>
                  {returnDate ? (
                    <>
                      <strong className="ref-date-display">
                        {formatReferenceDate(returnDate)}
                      </strong>
                      <span className="ref-box-sub">{formatWeekday(returnDate)}</span>
                    </>
                  ) : (
                    <span className="ref-return-promo">
                      {lang === 'bn'
                        ? 'রিটার্ন ফ্লাইটে আরও সাশ্রয় করুন'
                        : 'Save more on return flight'}
                    </span>
                  )}
                  <input
                    ref={returnInputRef}
                    type="date"
                    aria-label="Return Date"
                    className="ref-native-date-overlay"
                    value={returnDate || departDate || todayStr}
                    min={departDate || todayStr}
                    onChange={handleReturnChange}
                  />
                </div>
              </div>

              {/* TRAVELER, CLASS */}
              <div
                className="ref-box ref-box-traveler"
                onClick={() => {
                  setOpenDropdown(null);
                  setTravelerPopoverOpen((prev) => !prev);
                }}
              >
                <span className="ref-box-label">
                  {lang === 'bn' ? 'যাত্রী ও ক্লাস' : 'TRAVELER, CLASS'}
                </span>
                <strong className="ref-box-main">
                  {travelers}{' '}
                  {lang === 'bn'
                    ? 'জন যাত্রী'
                    : travelers > 1
                    ? 'Travelers'
                    : 'Traveler'}
                </strong>
                <span className="ref-box-sub">{cabinClass}</span>

                {travelerPopoverOpen && (
                  <div
                    className="ref-traveler-popover"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="ref-pop-row">
                      <span>{lang === 'bn' ? 'যাত্রী সংখ্যা' : 'Travelers'}</span>
                      <div className="ref-pop-counter">
                        <button
                          type="button"
                          onClick={() => setTravelers(Math.max(1, travelers - 1))}
                        >
                          −
                        </button>
                        <strong>{travelers}</strong>
                        <button
                          type="button"
                          onClick={() => setTravelers(travelers + 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="ref-pop-class-row">
                      <button
                        type="button"
                        className={`ref-class-chip ${cabinClass === 'Economy' ? 'active' : ''}`}
                        onClick={() => setCabinClass('Economy')}
                      >
                        {lang === 'bn' ? 'ইকোনমি' : 'Economy'}
                      </button>
                      <button
                        type="button"
                        className={`ref-class-chip ${cabinClass === 'Business' ? 'active' : ''}`}
                        onClick={() => setCabinClass('Business')}
                      >
                        {lang === 'bn' ? 'বিজনেস' : 'Business'}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Searchable Airport Dropdown Popover */}
              {openDropdown && (
                <div
                  className={`ref-airport-popover ${
                    openDropdown === 'from' ? 'align-from' : 'align-to'
                  }`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="ref-popover-search-wrap">
                    <span className="ref-popover-search-ico" aria-hidden="true">
                      🔍
                    </span>
                    <input
                      ref={airportSearchInputRef}
                      type="text"
                      className="ref-popover-search-input"
                      placeholder={lang === 'bn' ? 'এয়ারপোর্ট বা শহর খুঁজুন...' : 'Type to search'}
                      value={airportQuery}
                      onChange={(e) => setAirportQuery(e.target.value)}
                    />
                  </div>

                  <div className="ref-popover-list" role="listbox">
                    {filteredAirports.length > 0 ? (
                      filteredAirports.map((ap) => (
                        <button
                          key={ap.code}
                          type="button"
                          className="ref-airport-row"
                          onClick={() => selectAirport(ap.code)}
                        >
                          <span className="ref-plane-ico" aria-hidden="true">
                            ✈
                          </span>
                          <div className="ref-airport-row-text">
                            <div className="ref-airport-row-title">
                              {lang === 'bn' ? ap.airportBn : ap.airportEn},{' '}
                              <span className="ref-airport-code">{ap.code}</span>
                            </div>
                            <div className="ref-airport-row-sub">
                              {lang === 'bn' ? ap.countryBn : ap.countryEn}
                            </div>
                          </div>
                        </button>
                      ))
                    ) : (
                      <div className="ref-airport-empty">
                        {lang === 'bn' ? 'কোনো এয়ারপোর্ট পাওয়া যায়নি' : 'No matching airport'}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {tripType === 'multiCity' && (
              <div className="multicity-extra-row">
                <div className="multicity-field">
                  <label>{lang === 'bn' ? 'পরবর্তী গন্তব্য' : 'Next Destination'}</label>
                  <select
                    value={secondLegTo}
                    onChange={(e) => setSecondLegTo(e.target.value)}
                  >
                    {AIRPORTS.map((ap) => (
                      <option key={ap.code} value={ap.code}>
                        {lang === 'bn'
                          ? `${ap.cityBn} (${ap.code})`
                          : `${ap.cityEn} (${ap.code})`}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="multicity-field">
                  <label>{lang === 'bn' ? 'পরবর্তী ফ্লাইটের তারিখ' : 'Next Flight Date'}</label>
                  <input
                    type="date"
                    min={departDate || todayStr}
                    value={secondLegDate || departDate || todayStr}
                    onChange={(e) => setSecondLegDate(e.target.value)}
                  />
                </div>
              </div>
            )}

            <div className="ref-search-btn-wrap">
              <button type="submit" className="ref-yellow-btn">
                {lang === 'bn' ? 'সাবমিট ' : 'Submit'}
              </button>
            </div>
          </form>

          {errorMsg && <div className="portal-error-box">{errorMsg}</div>}

          {showContactForm && (
            <div className="flight-contact-panel">
              <div className="flight-summary-strip">
                <strong>
                  {lang === 'bn' ? 'নির্বাচিত ফ্লাইট তথ্য:' : 'Selected Flight Details:'}
                </strong>{' '}
                <span>
                  {lang === 'bn'
                    ? `${fromAirport.cityBn} (${fromAirport.code}) → ${toAirport.cityBn} (${toAirport.code}) • ${getTripTypeLabel('bn')} • ${departDate}${
                        returnDate ? ` ↔ ${returnDate}` : ''
                      } • ${travelers} জন (${cabinClass})`
                    : `${fromAirport.cityEn} (${fromAirport.code}) → ${toAirport.cityEn} (${toAirport.code}) • ${getTripTypeLabel('en')} • ${departDate}${
                        returnDate ? ` ↔ ${returnDate}` : ''
                      } • ${travelers} ${travelers > 1 ? 'Travelers' : 'Traveler'} (${cabinClass})`}
                </span>
              </div>

              {submittedSuccess ? (
                <div className="portal-success-box">
                  <h4>
                    ✓{' '}
                    {lang === 'bn'
                      ? 'আপনার ফ্লাইট ও যোগাযোগের তথ্য পাঠানো হয়েছে!'
                      : 'Your Flight & Contact Details Have Been Sent!'}
                  </h4>
                  <p>
                    {lang === 'bn'
                      ? 'অ্যাডমিনকে বিস্তারিত পাঠানো হয়েছে এবং আপনার ইমেইলে একটি ধন্যবাদ বার্তা ও ফ্লাইট সারাংশ পাঠানো হয়েছে।'
                      : 'Details were sent to our admin team and a thank-you email with your flight summary was sent to your email.'}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSendFlightRequest} className="flight-contact-form">
                  <h4>
                    {lang === 'bn'
                      ? 'আপনার যোগাযোগের তথ্য দিন'
                      : 'Please Share Your Contact Details'}
                  </h4>
                  <p>
                    {lang === 'bn'
                      ? 'আপনার তথ্য ও ফ্লাইট রিকোয়েস্ট অ্যাডমিনের কাছে পাঠানো হবে এবং আপনার ইমেইলে কনফার্মেশন/ধন্যবাদ মেইল যাবে।'
                      : 'We will send your flight inquiry and contact details to the admin and email a thank-you summary to you.'}
                  </p>

                  <div className="flight-contact-grid">
                    <div>
                      <label>{lang === 'bn' ? 'আপনার নাম *' : 'Full Name *'}</label>
                      <input
                        type="text"
                        required
                        value={contact.name}
                        onChange={(e) => setContact({ ...contact, name: e.target.value })}
                        placeholder={lang === 'bn' ? 'পূর্ণ নাম লিখুন' : 'Enter your full name'}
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
                        {lang === 'bn' ? 'অতিরিক্ত নোট (ঐচ্ছিক)' : 'Special Notes (Optional)'}
                      </label>
                      <input
                        type="text"
                        value={contact.notes}
                        onChange={(e) => setContact({ ...contact, notes: e.target.value })}
                        placeholder={
                          lang === 'bn'
                            ? 'পছন্দের এয়ারলাইন বা ভ্রমণ তথ্য'
                            : 'Preferred airline or travel note'
                        }
                      />
                    </div>
                  </div>

                  <div className="flight-contact-actions">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flight-submit-btn"
                    >
                      {submitting
                        ? lang === 'bn'
                          ? 'পাঠানো হচ্ছে...'
                          : 'Sending...'
                        : lang === 'bn'
                        ? 'ইমেইল পাঠান ও কনফার্ম করুন ✓'
                        : 'Send Flight Details & Thank-You Mail ✓'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}