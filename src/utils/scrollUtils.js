// src/utils/scrollUtils.js

const Scroll = {
  toTop: () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  toCourses: () => {
    const section = document.getElementById("CourseSection");
    section?.scrollIntoView({ behavior: "smooth" });
  },

  toAbout: () => {
    const section = document.getElementById("AboutSection");
    section?.scrollIntoView({ behavior: "smooth" });
  },

  toContact: () => {
    const section = document.getElementById("ContactSection");
    section?.scrollIntoView({ behavior: "smooth" });
  },
};

export default Scroll;
