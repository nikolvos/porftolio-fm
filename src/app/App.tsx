import { Navbar } from "./components/Sidebar";
import { NewAboutSection } from "./components/NewAboutSection";
import { InteractiveDemoSection } from "./components/InteractiveDemoSection";
import { NewProjectsSection } from "./components/NewProjectsSection";
import { NewContactSection } from "./components/NewContactSection";

export default function App() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <main>
        <NewAboutSection />
        <InteractiveDemoSection />
        <NewProjectsSection />
        <NewContactSection />
      </main>
    </div>
  );
}
