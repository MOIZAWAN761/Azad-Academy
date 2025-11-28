import logo from "../../assets/images/logo.jpeg"
import Scroll from "../../utils/scrollUtils";
const footerData = {
  logo: logo, // update if your logo name is different
  description:
    "Azad Academy — Empowering students with modern skills and real-world knowledge.",

  quickLinks: [
    { name: "Home", onClick: Scroll.toTop },
    { name: "About", onClick: Scroll.toAbout },
    { name: "Courses", onClick:  Scroll.toCourses },
    { name: "Contact", onClick:  Scroll.toContact },
  ],

  socials: [
    {
      name: "Facebook",
      url: "https://facebook.com",
      icon: "FaFacebookF",
      color: "#1877F2",
    },
    {
      name: "Instagram",
      url: "https://instagram.com",
      icon: "FaInstagram",
      color: "#E4405F",
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com",
      icon: "FaLinkedinIn",
      color: "#0A66C2",
    },
  ],

  copyright: "© 2025 Azad Academy. All Rights Reserved.",
};

export default footerData;
