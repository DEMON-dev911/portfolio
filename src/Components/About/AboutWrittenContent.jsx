import star from "../../assets/star.png";

const AboutWrittenContent = () => {

    const textStyle = {
        color: "transparent",
        WebkitTextStroke: "1px white",
        // fontFamily: "'Poppins', sans-serif",
        fontWeight: 900,
        fontSize: "5rem",
    }

    return ( <>
    <h2 className="font-permanent-marker flex items-center justify-center text-stone-200 mb-2 text-[5rem]" style={textStyle}>
            <img src={star} className="w-20 h-20 mr-3" />
            <span>Know-</span><span>about-</span><span>me.</span>
            <img src={star} className="w-20 h-20 ml-3" />
          </h2>
          <p className="text-[2rem] font-supermercado-one mb-2 text-stone-300">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae quos
            eligendi harum psum dolores laboriosam? Tempore veritatis aut odit?
          </p>
          <p className="text-[1.7rem] my-4 font-sail text-stone-300/80">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga
            voluptatibus dolor, tenetur officia officiis quia nihil. Provident harum
            nulla accusantium debitis sequi, perferendis non? Minima qui fugiat
            expedita eum laboriosam. Impedit alias quos voluptatibus neque provident
            ex rerum repellendus cum qui a veritatis consectetur, reprehenderit
            vitae eum autem, nulla porro in corporis possimus ullam eius hic
            molestiae. Animi, reprehenderit iusto.
          </p>
          </> );
}
 
export default AboutWrittenContent;