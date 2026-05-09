import AboutWrittenContent from "./AboutWrittenContent.jsx";
import AboutWork from "./AboutWork.jsx";

const About = () => {
  return (
    <div className="flex-row items-center justify-center text-center mt-10 mx-0 border-2 border-stone-300 p-16 rounded-lg">
      <AboutWrittenContent />
      <AboutWork />
    </div>
  );
};

export default About;
