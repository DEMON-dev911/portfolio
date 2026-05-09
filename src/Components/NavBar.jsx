const NavBar = () => {
  const textStyle = {
    color: "transparent",
    WebkitTextStroke: "1px white",
    fontFamily: "'Poppins', sans-serif",
    fontWeight: 900,
    fontSize: "5rem",
  };

  const glassStyle = {
    background: "rgba(255, 255, 255, 0.1)",
    borderRadius: "45px",
    boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
    backdropFilter: "blur(4px)",
    WebkitBackdropFilter: "blur(10px)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    borderRight: "4px solid rgba(255, 255, 255, 0.2)",
    borderBottom: "4px solid rgba(255, 255, 255, 0.2)",
    padding: "20px",
    color: "white",
    height: "5rem",
  };

  const link = {
    fontWeight: 900,
    fontSize: "1.7rem",
  };

  return (
    <>
      <nav
        className="flex items-center justify-center p-4 mx-10 my-6 w-[55%] fixed z-99999"
        style={glassStyle}
      >
        {/* <div className="text-[3rem] text-stone-400 pl-10 font-kumar pt-[0.9rem]">NavBar</div> */}
        <div className="gap-12 flex px-16 font-kumar pt-2.5">
          <a href="#home" className="text-stone-500 hover:text-stone-400 hover:underline" style={link}>
            Home
          </a>
          <a href="#about" className="text-stone-500 hover:text-stone-400 hover:underline" style={link}>
            About
          </a>
          <a href="#projects" className="text-stone-500 hover:text-stone-400 hover:underline" style={link}>
            Projects
          </a>
          <a href="#contact" className="text-stone-500 hover:text-stone-400 hover:underline" style={link}>
            Contact
          </a>
        </div>
      </nav>
    </>
  );
};

export default NavBar;
