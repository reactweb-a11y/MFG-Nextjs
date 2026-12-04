import HomeHeader from "@/components/HomeHeader";
import HomeFooter from "@/components/HomeFooter";

export default function PublicLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      <HomeHeader />
      <main className="flex-1">
        {children}
      </main>
      <HomeFooter />
    </div>
  );
}



