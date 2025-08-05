import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Footer from "./components/Footer/Footer";
import "./App.css";
import PriceCard from "./components/PriceCard/PriceCard";

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />

      {/* <button>helloclick me</button>

      <br></br>
      <button>helloclick me</button> */}

      {/* <PriceCard /> */}
      <PriceCard
        title="M A N A G E D - V I C I - P O W E R - 8 0"
        price="$249"
        period="/Month"
        description="Upto 10 Agents, Recordings Off Upto 8 Agents, Recordings On"
        features={[
          "2 Cores Dedicated CPU",
          "8 GB RAM",
          "80 GB NVMe SSD",
          "80 GB Snapshots",
          "1000 Mbit/S Port",
          "Unlimited Traffic",
          "Unlimited Support",
          "Automated Backups",
        ]}
      />

      <PriceCard
        title="M A N A G E D - V I C I - C L O U D - 2 4 0"
        price="$399"
        period="/Month"
        description="Upto 20 Agents, Recordings Off Upto 15 Agents, Recordings On"
        features={[
          "8 Cores VCPU",
          "16 GB RAM",
          "240 GB NVMe SSD",
          "240 GB Snapshots",
          "1000 Mbit/S Port",
          "Unlimited Traffic",
          "Unlimited Support",
          "Automated Backups",
        ]}
        highlight={true}
      />

      <Footer />
    </>
  );
};

export default App;
