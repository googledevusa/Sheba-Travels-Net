'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const DEFAULT_ADDRESS =
  'TA-118/3, Gulshan Badda Link Road, Behind PRAN Center, Dhaka, Bangladesh.';

const EMBED_MAP_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58410.112256489105!2d90.38631185025547!3d23.796114764268896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c702f4e46a0d%3A0xafb05b7eb16bb37d!2sSheba%20Travels%20International!5e0!3m2!1sen!2sbd!4v1795731209557!5m2!1sen!2sbd';

export default function Footer() {
  const { lang } = useLanguage();
  const [footerData, setFooterData] = useState({
    whatsappNumber: '8801711000000',
    footer: {
      address: DEFAULT_ADDRESS,
      hotline: '+৮৮০ ১৭১১-০০০০০০',
      email: 'info@shebatravelsbd.com',
    },
  });

  useEffect(() => {
    fetch('/api/admin/data')
      .then((res) => res.json())
      .then((data) => {
        if (data) {
          setFooterData({
            ...data,
            footer: {
              ...data.footer,
              address: data.footer?.address || DEFAULT_ADDRESS,
            },
          });
        }
      })
      .catch((err) => console.error(err));
  }, []);

  const officeAddress = footerData.footer?.address || DEFAULT_ADDRESS;

  const whatsappMessage =
    lang === 'bn'
      ? 'আসসালামু আলাইকুম, আমি সেবা ট্রাভেলস ইন্টারন্যাশনাল থেকে প্যাকেজ ও ফ্লাইট সম্পর্কে জানতে চাই।'
      : 'Assalamu Alaikum, I would like to inquire about packages and flights at Sheba Travels International.';

  const whatsappHref = `https://wa.me/${
    footerData.whatsappNumber || '8801711000000'
  }?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <footer id="footer" className="robi-footer-section">
      <div className="container">
        <div className="robi-footer-grid">
          {/* Column 1: Logo, Address, Contact & Compact Embedded Map */}
          <div className="footer-col brand-col">
            <img
              src="/images/logo.png"
              alt="Sheba Travels International"
              className="robi-footer-logo"
            />
            <p className="robi-footer-address">{officeAddress}</p>
            <p className="robi-footer-contact">
              {lang === 'bn' ? 'হটলাইন:' : 'Hotline:'} {footerData.footer?.hotline}
            </p>
            {footerData.footer?.email && (
              <p className="robi-footer-contact">
                {lang === 'bn' ? 'ইমেইল:' : 'Email:'} {footerData.footer.email}
              </p>
            )}

            {/* Very Short Embedded Google Map */}
            <div className="footer-mini-map-wrap">
              <iframe
                title="Sheba Travels International Office Map"
                src={EMBED_MAP_URL}
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="footer-mini-map"
              />
            </div>
          </div>

          {/* Column 2: Company */}
          <div className="footer-col">
            <h4>{lang === 'bn' ? 'কোম্পানি' : 'Company'}</h4>
            <ul>
              <li><a href="#">{lang === 'bn' ? 'আমাদের সম্পর্কে' : 'About Us'}</a></li>
              <li><a href="#">{lang === 'bn' ? 'কোম্পানি প্রফাইল' : 'Company Profile'}</a></li>
              <li><a href="#">{lang === 'bn' ? 'পরিচালক পর্ষদ' : 'Board of Directors'}</a></li>
           
              <li><a href="#">{lang === 'bn' ? 'নোটিশ' : 'Notice'}</a></li>
              <li><a href="#">{lang === 'bn' ? 'ক্যারিয়ার' : 'Career'}</a></li>
            </ul>
          </div>

          {/* Column 3: Useful Links */}
          <div className="footer-col">
            <h4>{lang === 'bn' ? 'দরকারী লিংক' : 'Useful Links'}</h4>
            <ul>
              <li><a href="#">{lang === 'bn' ? 'সার্কল বাংলাদেশ' : 'Cirkle Bangladesh'}</a></li>

              <li><a href="#">{lang === 'bn' ? 'বিডি টিকেমস' : 'BD Tickets'}</a></li>
              <li><a href="#">{lang === 'bn' ? 'সেবা শপ' : 'Sheba Shop'}</a></li>
              <li><a href="#">{lang === 'bn' ? 'বিনেজ কাফেলা' : 'Binge Kafela'}</a></li>
            </ul>
          </div>

          {/* Column 4: Help */}
          <div className="footer-col">
            <h4>{lang === 'bn' ? 'সহায়তা' : 'Help'}</h4>
            <ul>
              <li><a href="#">{lang === 'bn' ? 'সাপোর্ট চ্যানেল' : 'Speak Up Channel'}</a></li>
              <li><a href="#">{lang === 'bn' ? 'ফেক ওয়েবসাইট রিপোর্ট' : 'Report A Fake Website'}</a></li>
              <li><a href="#">{lang === 'bn' ? 'এবিএসি পলিসি' : 'ABAC Policy'}</a></li>
              <li><a href="#builder">{lang === 'bn' ? 'গ্রাহক সহায়তা' : 'Support'}</a></li>
            </ul>
          </div>

          {/* Column 5: Socials */}
          <div className="footer-col">
            <h4>{lang === 'bn' ? 'সোশ্যাল মিডিয়া' : 'Socials'}</h4>
            <ul className="social-links-list">
              <li>
                <a href="https://facebook.com" target="_blank" rel="noreferrer">
                  <span className="social-icon fb">f</span> Facebook
                </a>
              </li>
              <li>
                <a href="https://twitter.com" target="_blank" rel="noreferrer">
                  <span className="social-icon tw">𝕏</span> Twitter/X
                </a>
              </li>
              <li>
                <a href="https://instagram.com" target="_blank" rel="noreferrer">
                  <span className="social-icon ig">📷</span> Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="robi-footer-bottom">
          <div className="footer-copyright">
            © ২০২৬ Sheba Travels International. All rights reserved.
          </div>
          <div className="footer-policy-links">
            <a href="#">{lang === 'bn' ? 'প্রাইভেসি নোটিশ' : 'Privacy Notice'}</a>
            <a href="#">{lang === 'bn' ? 'শর্তাবলী' : 'Terms of Use'}</a>
            <a href="#">{lang === 'bn' ? 'কুকিজ পলিসি' : 'Cookies Policy'}</a>
            <a href="#">{lang === 'bn' ? 'সিকিউরিটি পলিসি' : 'Data Policy and Security'}</a>
            <a href="#">{lang === 'bn' ? 'এআই প্রিনিপলস' : 'AI Principles'}</a>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float whatsapp-float-img-btn"
        aria-label="WhatsApp Chat"
      >
        <img
          src="/images/whatsapp-icon.png"
          alt="WhatsApp"
          className="whatsapp-float-img"
        />
      </a>
    </footer>
  );
}