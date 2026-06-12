import Navbar from "./components/navbar";
import Main from "./components/main";
import Footer from "./components/footer";

export default function Home() {
  return (
    <div className="searchverse-page relative min-h-screen overflow-hidden text-white">
      <div className="searchverse-page-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-300/40 to-transparent" />
      <Navbar/>
      <Main/>
      <Footer/>
    </div>
  );
}
