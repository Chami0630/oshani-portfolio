
import Navbar from "./layout/Navbar";
import Footer from "./layout/Footer";
import ScrollProgress from "./components/ScrollProgress";
import Home from "./pages/Home";

export default function App() {
  return (
    <>
      <ScrollProgress />
      <Navbar />

      <main>
        <Home />
      </main>

      <Footer />
    </>
  );
}
