import Header from "../../components/creative/Header";
import Footer from "../../components/creative/Footer";
export const metadata = {
  title: "Creative & Marketing | Mind Frame Global",
};
export default function CreativeLayout({ children }) {
  return (
    <div className="creative-site creative-layout-creative-site">
      <Header />
      {children}
      <Footer />
    </div>
  );
}
