import About from "./components/About";

export default function Home() {
  return (
    <div className="min-h-screen relative">
      <div className="fixed top -z-10 min-h-screen w-full bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%, rgb(79, 100, 229, 0.3), rgba(255, 255, 255, 0))]"></div>
      <main>
        <About />
      </main>
    </div>
  );
}
