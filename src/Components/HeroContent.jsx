import TestSukuna from "../assets/testingSukuna3.png";
import star from "../assets/star.png";

const HeroContent = () => {
  const tiltedStyle = {
    clipPath: "polygon(0 0, 100% 0, 90% 100%, 0% 100%)",
    border: "1px solid #ccc",
    position: "relative",
  };

  const nameStyle = {
    color: "transparent",
    WebkitTextStroke: "1px white",
    fontFamily: "'Poppins', sans-serif",
    fontWeight: 900,
    fontSize: "3.7rem",
  };

  const bgImg = {
    backgroundImage: `url(${TestSukuna})`,
    backgroundSize: "40rem",
    backgroundPosition: "right",
  };

  return (
    <div className="flex" style={bgImg}>
      <div
        className="bg-stone-950 h-screen border-r-2 w-[65%]"
        style={tiltedStyle}
      >
        <div className="w-200">
          <h2
            className="text-[4rem] text-stone-300 pt-35 pl-10 flex"
            style={nameStyle}
          >
            Vortex - <span className="font-dancing-script ml-2">Developer</span> <img src={star} className="w-20 h-20 ml-3" />
          </h2>
          <h3 className="text-stone-400 font-permanent-marker text-[2rem] pt-6 pl-10">
            "Give up on your dreams and{" "}
            <strong className="hover:underline hover:text-stone-300">
              Die
            </strong>
            "
          </h3>
          <p className="text-[1rem] lg:text-[1.5rem] text-stone-500 pt-8 pl-10">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut
            doloremque<br></br> officiis vitae, quod commodi totam ipsum
            blanditiis eaque voluptatem recusandae, natus sed nemo dicta, nihil
            alias eius sequi quo laborum!<br></br>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut
            doloremque<br></br> officiis vitae, quod commodi totam ipsum
            blanditiis eaque voluptatem recusandae, natus sed nemo dicta, nihil
            alias eius sequi quo laborum!
          </p>
        </div>
      </div>
    </div>
  );
};

export default HeroContent;
