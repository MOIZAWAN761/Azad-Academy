import AboutIntro from "./AboutIntro";
import CoursesSection from "./course/Courses";
import Instructors from "../Instructor/AboutInstructor";

export default function AboutLayout(){
    return (
        <>
            <AboutIntro />
            <CoursesSection />
            <Instructors/>
        </>
    );
}