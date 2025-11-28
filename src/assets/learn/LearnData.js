import video from "../videos/5607902-uhd_3840_2160_24fps.mp4"
import photography from "./photgraphy.jpg"
import graphicdesign from "./GraphicDesign.avif"
const learnData = [
  {
    id: 1,
    title: "Cinematic Video Editing",
    description:
      "Learn professional video editing techniques to create stunning cinematic content.",
    video: video, // example video
    icon: "fas fa-film",
    color: "bg-orange-400/20 text-orange-400",
  },
  {
    id: 2,
    title: "Professional Photography",
    description:
      "Capture breathtaking moments with professional photography skills.",
    image:
      photography,
    icon: "fas fa-camera",
    color: "bg-teal-400/20 text-teal-400",
  },
  {
    id: 3,
    title: "Creative Graphic Design",
    description: "Master the art of visual communication with graphic design.",
    image:
     graphicdesign,
    icon: "fas fa-palette",
    color: "bg-yellow-400/20 text-yellow-400",
  },
];
export default learnData;