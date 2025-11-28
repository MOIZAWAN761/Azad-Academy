// src/components/contact/GetInTouchSection.jsx
import React from "react";
import {
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

const GetInTouchSection = () => {
  // Replace with your actual links
  const whatsappNumber = "923491993086";
  const facebookLink = "https://facebook.com/yourpage";
  const instagramLink = "https://instagram.com/yourpage";
  const youtubeLink = "https://youtube.com/yourchannel";

  return (
    <section className="py-20 px-6 bg-custom-theme">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT SIDE: Contact Info */}
        <div className="space-y-6">
          <h2 className="text-4xl font-bold text-custom-primary">
            Get in Touch
          </h2>

          <p className="text-custom-light text-lg leading-relaxed">
            We are always available to guide you and answer your queries. Reach
            out to us anytime!
          </p>

          {/* WhatsApp Button */}
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-custom-primary text-white px-5 py-3 rounded-full font-semibold hover:scale-105 transition-transform duration-300 w-max"
          >
            <FaWhatsapp size={20} /> WhatsApp Us
          </a>

          {/* Call Button */}
          <a
            href={`tel:+${whatsappNumber}`}
            className="block text-custom-primary font-medium hover:underline"
          >
            Call: +{whatsappNumber}
          </a>

          {/* Email */}
          <a
            href="mailto:moizawan965@gmail.com"
            className="block text-custom-primary font-medium hover:underline"
          >
            Email: info@academy.com
          </a>

          {/* Social Media Icons */}
          <div className="flex gap-4 mt-4">
            <a
              href={facebookLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-custom-primary hover:text-custom-secondary transition-colors"
            >
              <FaFacebookF size={20} />
            </a>
            <a
              href={instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-custom-primary hover:text-custom-secondary transition-colors"
            >
              <FaInstagram size={20} />
            </a>
            <a
              href={youtubeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-custom-primary hover:text-custom-secondary transition-colors"
            >
              <FaYoutube size={20} />
            </a>
          </div>
        </div>

        {/* RIGHT SIDE: Google Map */}
        <div className="w-full h-80 md:h-[400px] rounded-xl overflow-hidden shadow-lg">
          <iframe
            // src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE_HERE"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3294.95374646019!2d73.1885441745651!3d34.326197303217214!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38de3d6d8c0b4603%3A0x96888e345ffd2b82!2sRoyal%20College%20of%20Sciences%20Mansehra!5e0!3m2!1sen!2s!4v1764317074390!5m2!1sen!2s"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default GetInTouchSection;
