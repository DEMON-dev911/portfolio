import sukunaAbout from "../../assets/sukunaAbout1.png";

const AboutWork = () => {
  return (
    <div className="flex items-center justify-center">
      <div className="text-3xl mr-16 flex-row items-center justify-center">
        <h2>05</h2>
        <p>Projects</p>
      </div>
      <span className="bg-stone-700 h-64 w-0.5 mr-16 lg:mr-12"></span>
      <img
        src={sukunaAbout}
        className="rounded-3xl border-stone-800 lg:w-[40rem] border-4"
      />
      <span className="bg-stone-700 h-64 w-0.5 ml-16 lg:ml-12"></span>
      <div className="text-3xl ml-16 flex-row items-center justify-center">
        <h2>1.5 yrs</h2>
        <p>Mastery</p>
      </div>
    </div>
  );
};

export default AboutWork;
