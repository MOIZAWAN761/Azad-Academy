import React from "react";
import socialData from "../../assets/social-links/socialData";
import { FaPhoneAlt, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

const icons = {
  facebook: <FaFacebookF size={20} />,
  instagram: <FaInstagram size={20} />,
  youtube: <FaYoutube size={20} />,
};

const ContactCard = () => {
  return (
    <div className="w-full max-w-md bg-custom-card rounded-2xl shadow-xl p-8 space-y-6 border border-white/10">
      {/* Heading */}
      <h3 className="text-3xl font-bold text-custom-primary text-center mb-4">
        Contact Us
      </h3>

      {/* Phone */}
      <div className="flex items-center gap-4 text-custom-theme">
        <FaPhoneAlt className="text-custom-primary" />
        <a
          href={`tel:${socialData.phone}`}
          className="hover:text-blue-600 transition"
        >
          {socialData.phone}
        </a>
      </div>

      {/* WhatsApp */}
      <div className="flex items-center gap-4 text-custom-theme">
        <FaWhatsapp className="text-green-500" />
        <a
          href={`https://wa.me/${socialData.whatsapp}`}
          target="_blank"
          className="hover:text-green-400 transition"
        >
          Chat on WhatsApp
        </a>
      </div>

      {/* Email */}
      <div className="flex items-center gap-4 text-custom-theme">
        <FaEnvelope className="text-yellow-300" />
        <a
          href={`mailto:${socialData.email}`}
          className="hover:text-yellow-200 transition"
        >
          {socialData.email}
        </a>
      </div>

      {/* Social Icons */}
      <div className="pt-4">
        <h4 className="text-custom-light mb-2">Follow Us</h4>

        <div className="flex gap-4">
          {socialData.socials.map((item, index) => (
            <a
              key={index}
              href={item.url}
              target="_blank"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition"
              style={{ color: "white" }} // default icon color
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = item.hoverColor)
              }
              onMouseLeave={(e) => (e.currentTarget.style.color = "white")}
            >
              {icons[item.icon]}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContactCard;
