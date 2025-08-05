import React from "react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#007BBD] text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
        {/* Left Section */}
        <div>
          <img src="/logo.png" alt="Callix Logo" className="w-28 mb-4" />
          <p className="text-sm leading-relaxed">
            At Callix, we know managing customer communications can feel
            overwhelming. That’s why our cloud-native platform brings harmony to
            your operations — seamlessly unifying inbound, outbound, and blended
            workflows so your agents stay focused and your customers always get
            the support they need.
          </p>

          <div className="mt-6">
            <h3 className="font-semibold mb-2">Comany Information</h3>
            <p className="text-sm">
              Office: 1309 Coffeen Avenue STE 1200 Sheridan, Wyoming 82801 USA
            </p>
            <p className="text-sm">
              Send mail:{" "}
              <a href="mailto:office@callix.ai" className="underline">
                office@callix.ai
              </a>
            </p>
            <p className="text-sm">Call us: +1 (954) 990 0053</p>
          </div>

          <div className="flex gap-4 mt-4 text-sm">
            <a href="#">Facebook</a>
            <a href="#">Twitter / X</a>
            <a href="#">Instagram</a>
            <a href="#">Skype</a>
            <a href="#">Telegram</a>
          </div>
        </div>

        {/* Middle Section */}
        <div>
          <h3 className="font-semibold mb-3">Call Center</h3>
          <ul className="space-y-1 text-sm">
            <li>Fully Managed Dialer</li>
            <li>Inbound Call Center</li>
            <li>Outbound Call Center</li>
            <li>Blended Call Center</li>
            <li>GQautodial Software Solutions</li>
          </ul>
        </div>

        {/* Right Section */}
        <div>
          <h3 className="font-semibold mb-3">VICIdial Solutions</h3>
          <ul className="space-y-1 text-sm mb-4">
            <li>VICIdial Expert</li>
            <li>VICIdial Hourly Support</li>
            <li>VICIdial Dedicated Tech</li>
          </ul>

          <div className="bg-white text-black rounded-md flex items-center justify-between px-4 py-2 text-sm">
            <span>Don't miss the laster news from us...</span>
            <button className="text-lg">→</button>
          </div>
          <p className="text-xs mt-2">
            Please sign up to follow the latest news and events from us, we
            promise not to spam your inbox.
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-black text-white text-xs py-3 flex flex-col md:flex-row justify-between items-center px-4">
        <p>Copyright © 2025 Callix llc. All Rights Reserved.</p>
        <div className="flex gap-4 mt-2 md:mt-0">
          <a href="#">Confidentiality & Privacy</a>
          <a href="#">Terms Of Service</a>
          <a href="#">Refund Policy</a>
          <a href="#">Disclaimer</a>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 bg-[#002b4d] text-white w-10 h-10 flex items-center justify-center rounded-full shadow-md hover:bg-[#004b7a]"
      >
        ↑
      </button>
    </footer>
  );
};

export default Footer;
