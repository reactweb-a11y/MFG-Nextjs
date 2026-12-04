import Header from "../../components/it-solutions/Header";
import Footer from "../../components/it-solutions/Footer";
export const metadata = { title: "IT Solutions | Mind Frame Global" };
export default function ITLayout({ children }) {
  return (
    <div
      className="it-site"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "#F5F7FC",
        color: "#0B1220",
        fontFamily: "'Outfit',system-ui,sans-serif",
        WebkitFontSmoothing: "antialiased",
      }}
    >
      <style>{` .it-site a{color:#0D5BD7;text-decoration:none;cursor:pointer}.it-site input::placeholder,.it-site textarea::placeholder{color:#8A93A0} .it-site a[aria-disabled=true]{cursor:default} @keyframes itMarq{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes itIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes itBlink{0%,100%{opacity:1}50%{opacity:.25}}
@keyframes itBar{0%,100%{transform:scaleY(.55)}50%{transform:scaleY(1)}}
@keyframes itSpin{to{transform:rotate(360deg)}}
`}</style>
      <Header />
      <main style={{ flex: 1, minWidth: 0 }}>{children}</main>
      <Footer />
    </div>
  );
}
