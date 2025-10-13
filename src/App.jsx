import "./App.css";

export default function App() {
  return (
    <div>
      <Hero />
      <SolutionSection />
      <HealthSection />
      <LastSection />
    </div>
  );
}

//  left-1/2 md:left:1/2 lg:left-2/5 top-1/3  md:top-1/3 lg:top-55
// bg-gradient-radial circle from-[#3C3D37] to-[#1E201E]

function Hero() {
  return (
    <div className="relative bg-[radial-gradient(circle_at_top,_#3C3D37,_#1E201E)]   min-h-screen w-full">
      <Nav />
      <p className=" text-white uppercase text-xs md:text-sm font-light tracking-widest absolute -translate-x-[4.5rem] left-1/2 md:left:1/2 min-lg:left-2/4 min-lg:-translate-x-[7rem] top-1/3  md:top-1/3 min-lg:top-1/3  ">
        i am
      </p>
      <h1 className="text-white uppercase text-8xl md:text-8xl lg:text-9xl font-bold tracking-wide absolute left-1/2 -translate-x-1/2 translate-y-1/2 top-1/3 ">
        tura
      </h1>

      <p className="text-white uppercase text-sm font-light tracking-widest absolute top-1/2 md:top-2/4 min-lg:top-3/5  left-2/4">
        a junior
      </p>
      <p className="uppercase text-white text-sm font-light tracking-widest absolute top-1/2 md:top-2/4 min-lg:top-3/5  left-2/4 translate-y-7">
        web developer
      </p>

      <div className="absolute bottom-6 md:bottom-8 min-lg:bottom-10 left-5 md:left-8 min-lg:left-12">
        <a href="#">
          <img
            src="/facebook.png"
            className="mb-5 w-4 md:w-5 min-lg:w-6 "
            alt="logo"
          />{" "}
        </a>
        <a href="#">
          <img
            src="/twitter.png"
            className="mb-5 w-4 md:w-5 min-lg:w-6"
            alt="logo"
          />{" "}
        </a>
        <a href="#">
          <img
            src="/instagram.png"
            alt="logo"
            className=" w-4 md:w-5 min-lg:w-6"
          />{" "}
        </a>
      </div>

      <div className="absolute bottom-6 md:bottom-8 lg:bottom-10 right-4 md:right-8 lg:right-12">
        <p className="uppercase text-sm lg:text-lg text-white tracking-wider font-semibold rotate-270 -translate-y-3 md:-translate-y-5 lg:-translate-y-1/2 mb-10">
          shrikm
        </p>
        <p className="text-white text-xs lg:text-sm font-extralight tracking-wide rotate-270 -translate-y-5 md:-translate-y-3 lg:-translate-y-3/4 ">
          110#34
        </p>
      </div>
    </div>
  );
}

// function Icons(){
//   return(
//     <div className="absolute bottom-6 md:bottom-8 min-lg:bottom-10 left-5 md:left-8 min-lg:left-12">
//     <a href="#">
//       <img
//         src="/facebook.png"
//         className="mb-5 w-4 md:w-5 min-lg:w-6 "
//         alt="logo"
//       />{" "}
//     </a>
//     <a href="#">
//       <img
//         src="/twitter.png"
//         className="mb-5 w-4 md:w-5 min-lg:w-6"
//         alt="logo"
//       />{" "}
//     </a>
//     <a href="#">
//       <img
//         src="/instagram.png"
//         alt="logo"
//         className=" w-4 md:w-5 min-lg:w-6"
//       />{" "}
//     </a>
//   </div>
//   )
// }

// function Tura() {
//   return (
//     <div className="min-h-screen w-full">
//       <p className=" text-white uppercase text-xs md:text-sm font-light tracking-widest absolute -translate-x-[4.5rem] left-1/2 md:left:1/2 min-lg:left-2/4 min-lg:-translate-x-[7rem] top-1/3  md:top-1/3 min-lg:top-1/3  ">
//         i am
//       </p>
//       <h1 className="text-white uppercase text-8xl md:text-8xl lg:text-9xl font-bold tracking-wide absolute left-1/2 -translate-x-1/2 translate-y-1/2 top-1/3 ">
//         tura
//       </h1>

//       <p className="text-white uppercase text-sm font-light tracking-widest absolute top-1/2 md:top-2/4 min-lg:top-3/5  left-2/4">
//         a junior
//       </p>
//       <p className="uppercase text-white text-sm font-light tracking-widest absolute top-1/2 md:top-2/4 min-lg:top-3/5  left-2/4 translate-y-7">
//         web developer
//       </p>
//     </div>
//   );
// }

function Nav() {
  return (
    <div className="flex justify-between items-center py-4 px-5 md:px-8 lg:px-12 bg-transparent absolute top-0 inset-x-0 z-50 ">
      {/* Left side - Logo */}
      <div className="grid grid-rows-2 gap-0 justify-center">
        <span className="block text-white text-xl md:text-2xl lg:text-3xl uppercase tracking-wider leading-none">
          tu
        </span>
        <span className="block text-white text-xl md:text-2xl lg:text-3xl uppercase tracking-wider leading-none">
          ra
        </span>
      </div>

      {/* Right side - Navigation links */}
      <div>
        <ul className="flex space-x-6">
          <li>
            <a
              href="#"
              className=" text-white text-sm md:text-md lg:text-base hover:text-blue-600 uppercase font-normal md:font-medium transition-colors duration-200"
            >
              protects
            </a>
          </li>
          <li>
            <a
              href="#"
              className=" text-white text-sm md:text-md lg:text-base hover:text-blue-600 uppercase font-normal md:font-medium transition-colors duration-200"
            >
              contact
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}

// *******************************
const steps = [
  {
    number: 1,
    header: "Contact us",
    description: "Contact us to noost your brand visibility.",
  },
  {
    number: 2,
    header: "Consult",
    description: "Contact us to noost your brand visibility.",
  },
  {
    number: 3,
    header: "Place Order",
    description: "Contact us to noost your brand visibility.",
  },
  {
    number: 4,
    header: "Payment",
    description: "Contact us to noost your brand visibility.",
  },
];

{
  /* <div className="bg-[#F7CAC9] [400]:h-100dvh [400]:100dvw [400]:grid-cols-1 ">
      <div className="py-30 bg-[#FDFAF6] grid grid-rows-[30rem_30rem] lg:grid-cols-[25rem_22rem] justify-center gap-25 h-full w-full items-center">
 */
}

function SolutionSection() {
  return (
    <div className="py-10 px-8 w-full min-h-screen items-center bg-[#FDFAF6] grid grid-rows-[30rem] content-center md:grid-rows-[30rem] md:justify-self-center md:content-center lg:grid-cols-[30rem_30rem] lg:justify-self-center lg:justify-center lg:gap-5">
      <img
        src="/OBFINX0.jpg"
        alt="solution image................"
        className="w-sm justify-self-center w-full"
      />

      <div className="flex flex-col items-center md:flex flex-col items-center lg:items-start row-start-1 lg:col-start-2">
        <h2 className="font-bold text-3xl tracking-wide capitalize mb-2 lg:text-4xl">
          simple
          <span className="text-[#EF7722]"> solutions!</span>
        </h2>
        <p className="text-sm tracking-wide text-[#57564F] mb-6">
          We understand that no two buisnesses are alike. That's why we take the
          time to understnd.
        </p>
        <ul>
          <li>
            {steps.map((step) => (
              <Steps
                number={step.number}
                header={step.header}
                description={step.description}
                key={step.number}
              />
            ))}
          </li>
        </ul>

        <div className="flex gap-9 md:gap-15 lg:gap-20 mt-5">
          <button className="bg-[#EF7722] py-2 px-7 font-medium text-base rounded-md text-white lg:px-8  lg:font-medium shadow-[0_8px_15px_-3px_#EF7722]">
            Get Started
          </button>
          <button className="border-3 border-[#EF7722] py-2 px-7 font-medium text-base rounded-md text-[#EF7722] lg:px-8  lg:font-medium">
            Read More
          </button>
        </div>
      </div>
    </div>
  );
}

function Steps({ number, header, description }) {
  return (
    <div className="grid grid-cols-[2rem_1fr] gap-6 items-center ">
      <div className="relative flex justify-center items-center">
        <span className="rounded-full bg-[#EF7722] font-medium w-[2rem] text-white h-[2rem] flex justify-center items-center">
          {number}
        </span>

        {number === steps.length ? (
          ""
        ) : (
          <span className="absolute top-full left-1/2 transform -translate-x-1/2">
            |
          </span>
        )}
      </div>

      {/* Content */}
      <div className="mb-5">
        <h4 className="text-lg font-semibold tracking-wider -mb-1">{header}</h4>
        <p className="text-xs tracking-wide font-normal text-[#7A7A73] ">
          {description}
        </p>
      </div>
    </div>
  );
}

// ***************************************
const cards = [
  {
    icon: <img src="/office.png" />,
    name: "Neurmiog Clinic",
    description:
      "This program you are trained to improve your stregth through many",
  },
  {
    icon: <img src="/home.png" />,
    name: "Pthology Clinic",
    description:
      "This program you are trained to improve your stregth through many",
  },
  {
    icon: <img src="/secure.png" />,
    name: "Patiliartic Clinic",
    description:
      "This program you are trained to improve your stregth through many",
  },
  {
    icon: <img src="/health-insurance.png" />,
    name: "Health clinic",
    description:
      "This program you are trained to improve your stregth through many",
  },
];

function HealthSection() {
  return (
    <div className="relative py-40 md:py-25 bg-[#E7D3D3] ">
      <div className="absolute top-[8%] left-1/2 -translate-x-1/2 h-[90%] w-[90%]  md:-translate-x-1/2 md:w-[95%] md:h-[93%] lg:h-[50%] bg-[#0DB559] rounded-2xl z-0 overflow-hidden ">
        <span className="max-md:hidden absolute right-[-20rem] rounded-full border-[4rem] border-[#0DB580] w-[45rem] h-[45rem]  "></span>
        <span className="absolute top-[-20rem] left-[-10rem] rounded-full bg-[#0DB580] w-[35rem] h-[35rem]  "></span>
      </div>
      <div className="relative w-[80%] md:w-[85%] bg-transparent m-auto flex flex-col gap-10 z-10">
        <div className="grid grid-rows-1 w-[100%] gap-2  md:grid-cols-3 md:gap-[2rem]">
          <h2 className="tracking-wide self-center font-bold text-3xl lg:text-4xl xl:text-5xl text-white capitalize">
            service for your health
          </h2>
          <p className="self-center mb-6 text-white font-light text-sm md:mb-0  lg:mb-0 lg:text-lg lg:font-medium lg:tracking-wider">
            Service we provide toy with the following information pictures your
            best option.
          </p>
          <button
            className="justify-self-start md:justify-self-end md:self-center 
            bg-white rounded-xl 
            text-sm md:text-md
              py-[0.5rem] 
              px-[2rem] md:px-[0.9rem]
                h-[3rem] xl:h-[3rem] [1544]:h-[3rem] 
            w-[60%] md:w-[90%] lg:w-[75%]  "
          >
            Book an Appointment
          </button>
        </div>

        <span className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[2rem] w-[100%] justify-items-center ">
          {cards.map((card) => (
            <Cards img={card.icon} name={card.name} desc={card.description} />
          ))}
        </span>
      </div>
    </div>
  );
}

function Cards({ img, name, desc }) {
  return (
    <div className="p-6 w-[100%] h-[19rem] rounded-2xl bg-white">
      <div className="py-9">
        <span className="block mb-3">{img} </span>
        <h3 className="capitalize mb-6 font-bold tracking-wide text-xl xl:text-xl ">
          {name}{" "}
        </h3>
        <p className="text-[#7A7A73] text-sm lg:text-medium">{desc} </p>
      </div>
    </div>
  );
}

function LastSection() {
  return (
    <div className="relative bg-[radial-gradient(circle_at_top,_#3C3D37,_#1E201E)] py-35 px-15 md:py-0 ">
      <Nav />

      <div className="grid grid-cols-1 md:grid-cols-2 w-1/2 place-content-center h-screen w-full">
        <div className="p-10 mb-8 place-items-center md:w-[80%] md:mb-0 md:justify-self-center md:items-center ">
          <h2 className="mb-8 text-white uppercase text-3xl tracking-wider font-bold">
            contact
          </h2>
          <p className="mb-5 text-white flex justify-center items-center">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Repudiandae,soluta velit voluptatum eaque, error placeat impedit rem
            ullam illo laborum iste, sed eveniet veniam reiciendis iure quaerat.
          </p>

          <h3 className="text-white capitalize font-bold">address</h3>
          <p className="text-white mb-4">city, Erbil iraq</p>

          <h3 className="text-white capitalize font-bold">phone</h3>
          <p className="text-white mb-4">+960 750 115 16++</p>

          <h3 className="text-white capitalize font-bold">E-mail</h3>
          <p className="text-white">email@email.com </p>
        </div>

        <div className="flex justify-center">
          <form className="flex flex-col p-10 justify-center items-center w-[85%] p-10v shadow-[-15px_10px_25px_rgba(0,0,0,0.3),_5px_6px_15px_rgba(0,0,0,0.3)] ">
            <h2 className="mb-8  w-[90%] flex justify-center uppercase tracking-widest text-white text-3xl font-bold">
              contact form
            </h2>
            <input
              type="text"
              placeholder="First name"
              className="block mb-5 text-white border-b-2 pb-2 text-md  w-[90%] "
            />
            <input
              type="text"
              placeholder="Last name"
              className="block mb-5 text-white border-b-2 pb-2 text-md w-[90%]"
            />
            <input
              type="email"
              placeholder="Email@"
              className="block mb-5 text-white border-b-2 pb-2 text-md w-[90%]"
            />
            <input
              type="text"
              placeholder="Message"
              className="block mb-10 text-white border-b-2 pb-2 text-md  w-[90%]"
            />
            <input
              type="submit"
              value="SEND MESSAGE →"
              className="flex justify-center text-white shadow-[5px_10px_10px_rgba(0,0,0,0.3)] w-[15rem] h-[3rem]  "
            />
          </form>
        </div>
      </div>

      <div className="absolute bottom-6 md:bottom-8 min-lg:bottom-10 left-5 md:left-8 min-lg:left-12">
        <a href="#">
          <img
            src="/facebook.png"
            className="mb-5 w-4 md:w-5 min-lg:w-6 "
            alt="logo"
          />{" "}
        </a>
        <a href="#">
          <img
            src="/twitter.png"
            className="mb-5 w-4 md:w-5 min-lg:w-6"
            alt="logo"
          />{" "}
        </a>
        <a href="#">
          <img
            src="/instagram.png"
            alt="logo"
            className=" w-4 md:w-5 min-lg:w-6"
          />{" "}
        </a>
      </div>

      <div className="absolute bottom-6 md:bottom-8 lg:bottom-10 right-4 md:right-8 lg:right-12">
        <p className="uppercase text-sm lg:text-lg text-white tracking-wider font-semibold rotate-270 -translate-y-3 md:-translate-y-5 lg:-translate-y-1/2 mb-10">
          shrikm
        </p>
        <p className="text-white text-xs lg:text-sm font-extralight tracking-wide rotate-270 -translate-y-5 md:-translate-y-3 lg:-translate-y-3/4 ">
          110#34
        </p>
      </div>
    </div>
  );
}
