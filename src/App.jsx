import Header from "./components/Header";
import Hero from "./components/Hero";
import Overview from "./components/Overview";
import Features from "./components/Features";
import Team from "./components/Team";
import Footer from "./components/Footer";
import InteractiveGrid from "./components/InteractiveGrid";
import CyberBackground from "./components/CyberBackground";

function App() {
  return (
    <div className="bg-[##050505]">

      <CyberBackground />

      <Header />

      <Hero />

      <Overview />

      <Features />

      <Team />

      <Footer />

      <div className="scanlines" />

    </div>
  );
}

export default App;