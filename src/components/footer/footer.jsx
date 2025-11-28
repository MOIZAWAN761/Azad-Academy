import React from "react";
import { motion } from "framer-motion";
import footerData from "../../assets/footer/footerdata";
import * as Icons from "react-icons/fa";

const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.2, duration: 0.8 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Footer = () => {
  const { logo, description, quickLinks, socials, copyright } = footerData;

  return (
    <motion.footer
      className="bg-custom-bg text-white py-12 px-6 mt-20"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
      variants={containerVariants}
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
        {/* Logo + Description */}
        <motion.div variants={itemVariants}>
          <img
            src={logo}
            alt="logo"
            className="w-32 mb-4 cursor-pointer"
            onClick={footerData.quickLinks[0].onClick}
          />
          <p className="text-gray-300 leading-relaxed">{description}</p>
        </motion.div>

        {/* Quick Links */}
        <motion.div variants={itemVariants}>
          <h3 className="text-xl font-bold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {quickLinks.map((link, i) => (
              <li key={i}>
                <a
                  href={link.href}
                  className="cursor-pointer text-custom-theme hover:text-[#2472B3] transition"
                  onClick={link.onClick}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Social Icons */}
        <motion.div variants={itemVariants}>
          <h3 className="text-xl font-bold mb-4">Follow Us</h3>
          <div className="flex gap-4">
            {socials.map((item, i) => {
              const IconComponent = Icons[item.icon];
              return (
                <a
                  key={i}
                  href={item.url}
                  target="_blank"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:scale-125 transition"
                  style={{ color: "white" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = item.color)
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "rgba(255,255,255,0.1)")
                  }
                >
                  <IconComponent size={20} />
                </a>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Bottom Line */}
      <motion.div
        className="text-center text-gray-400 mt-12 border-t border-white/10 pt-6"
        variants={itemVariants}
      >
        {copyright}
      </motion.div>
    </motion.footer>
  );
};

export default Footer;
