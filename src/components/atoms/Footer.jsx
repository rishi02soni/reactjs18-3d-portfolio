const Footer = () => {
  return (
    <footer className="w-full py-5 text-center text-white opacity-80">
      <p className="text-[15px]">📧 rishisoni02k@gmail.com</p>
      <p className="text-[15px]">📞 +91 9296161262</p>

      <p className="text-[13px] mt-2 opacity-70">
        © {new Date().getFullYear()} Rishi Soni — All Rights Reserved
      </p>
    </footer>
  );
};

export default Footer;
