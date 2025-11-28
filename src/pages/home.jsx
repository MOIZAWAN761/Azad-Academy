import Hero from "../components/hero/HeroLayout";
import AboutLayout from "../components/about/AboutLayout";
import LearnSection from "../components/learn/Learn";
import StudentFeedbackSection from "../components/feedback/FeedBack";

import GetInTouchSection from "../components/Contact-us/Contact";

export default function Home() {
  return (
    <div>
      <Hero />
      <AboutLayout />
      <LearnSection />
      <StudentFeedbackSection />
      <GetInTouchSection />
    </div>
  );
}
