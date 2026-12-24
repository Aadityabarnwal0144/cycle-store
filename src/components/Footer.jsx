const Footer = () => {
  return (
    <footer className="bg-[#1A251D] text-gray-300 py-6 text-center border-t-2 border-black">
      <h2 className="text-xl font-semibold text-white">GLOBAL CYCLE STORE</h2>
      <p className="text-sm text-gray-400 mt-2">
        © {new Date().getFullYear()} Global Cycle Store. All rights reserved.
      </p>

      {/* Map Link */}
      <p className="mt-2">
        <a
          href="https://www.google.com/maps/place/Global+Cycles/@22.2250948,84.8603571,17z/data=!3m1!4b1!4m6!3m5!1s0x3a201fb3275107b1:0x9d5e59e2674c4b81!8m2!3d22.2250948!4d84.862932!16s%2Fg%2F11r_qnl00n?entry=ttu&g_ep=EgoyMDI1MDgxNy4wIKXMDSoASAFQAw%3D%3D"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:text-blue-300 underline"
        >
          Find Us on Google Maps
        </a>
      </p>
    </footer>
  );
};

export default Footer;
