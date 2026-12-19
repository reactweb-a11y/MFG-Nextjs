import Header from "../../components/it-solutions/Header";
import Footer from "../../components/it-solutions/Footer";
export const metadata = {
  title: "IT Solutions | Mind Frame Global",
};
export default function ITLayout({ children }) {
  return (
    <div className="it-site it-layout-it-site">
      <Header />
      <main className="it-layout-main">{children}</main>
      <Footer />
    </div>
  );
}
