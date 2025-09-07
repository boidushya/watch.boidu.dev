import BackdropWrapper from "@/components/backdrops/wrapper";
import CommandMenu from "@/components/cmdk";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Main from "@/components/main";

// colors
import TasteTheRainbow from "@/components/color-picker";
import { useFontColorStore } from "@/utils/stores";

function App() {
  const {colorModalOpen} = useFontColorStore()
  return (
    <div className="h-screen bg-gradient-to-b dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 dark:text-zinc-100 transition-colors text-zinc-900 from-zinc-200 via-zinc-100 to-zinc-200">
      <Header />
      <Main />
      <Footer />
      <BackdropWrapper />
      <CommandMenu />

      {colorModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <TasteTheRainbow />
        </div>
      )}
    </div>
  );
}

export default App;
