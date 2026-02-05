import Navbar from "@/components/navbar";
import Main from "@/components/main"
import BottomBar from "@/components/bottombar"

export default function Home() {
  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <Main />
      <BottomBar />
    </div>
  );
}
