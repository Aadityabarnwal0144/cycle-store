import cycle from "../assets/cycle.png";

export default function Home() {
  return (
    <div className="bg-[#1A251D] min-h-screen text-white flex flex-col">
      {/* Navbar */}
      <nav className="relative flex flex-col md:flex-row justify-between items-center px-6 py-6 gap-3 mt-5">
        {/* Big background text - always centered */}
        <h1 className="absolute top-0 left-1/2 -translate-x-1/2 text-[12vw] md:text-[8vw] font-extrabold text-white/16 tracking-tight">
          G STORE
        </h1>

        {/* Foreground nav items */}
        <h1 className="hidden md:block text-lg md:text-xl font-bold z-10">
          GLOBAL CYCLE STORE
        </h1>

        <span className="relative mt-16 md:mt-0 text-xl md:text-2xl font-semibold text-center z-10">
          Welcome to Our Store
        </span>
      </nav>

      {/* Hero Section */}
      <div className="flex flex-col-reverse md:flex-row items-center justify-between flex-1 px-6 md:px-16 gap-10 relative">
        {/* Left Content */}
        <div className="w-full md:w-1/2 text-left space-y-6">
          <h2 className="text-2xl md:text-4xl font-semibold leading-snug">
            Get your first Cycle of <br /> your college
          </h2>
          <p className="text-gray-300">
            We have cycles at very affordable prices. Get your
            <br />
            first cycle for College.
          </p>
        </div>

        {/* Right Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src={cycle}
            alt="Global Cycle Store bicycle"
            className="w-full max-w-lg object-contain"
          />
        </div>
      </div>
    </div>
  );
}
