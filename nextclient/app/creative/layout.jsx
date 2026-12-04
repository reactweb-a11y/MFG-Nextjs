import Header from "../../components/creative/Header";
import Footer from "../../components/creative/Footer";
export const metadata = { title: "Creative & Marketing | Mind Frame Global" };
export default function CreativeLayout({ children }) {
  return (
    <div
      className="creative-site"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "#F4F2ED",
        color: "#0A1626",
        fontFamily: "'Outfit',system-ui,sans-serif",
        WebkitFontSmoothing: "antialiased",
      }}
    >
      <style>{`@keyframes mfin{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}} .creative-site a{color:#0D5BD7;text-decoration:none;cursor:pointer}.creative-site input::placeholder,.creative-site textarea::placeholder{color:#8A93A0}.creative-site .dk input::placeholder{color:rgba(255,255,255,.4)}`}</style>
      <Header />
      {children}
      <Footer />
    </div>
  );
}
