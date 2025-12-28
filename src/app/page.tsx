import Navbar from "@/components/Navbar";
import Landing from "@/components/Landing";
import SystemArchitecture from "@/components/SystemArchitecture";
import SafeIoT from "@/components/SafeIoT";
import Credentials from "@/components/Credentials";
import Timeline from "@/components/Timeline";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-[#020617] text-white">
        <Landing />
        <SystemArchitecture />
        <SafeIoT />
        <Credentials />
        <Timeline />
        <Contact />
      </div>
    </>
  );
}
