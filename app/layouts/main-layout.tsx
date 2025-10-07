import { Outlet } from "react-router";
import Navbar from "~/components/navbar";

interface MainLayoutProps {}
function MainLayout({}: MainLayoutProps) {
  return (
    <main className="flex flex-col min-h-screen min-w-full bg-background-light dark:bg-background-dark text-background-dark dark:text-background-light font-display">
      <nav className="app-container border-b border-primary">
        <Navbar />
      </nav>
      {/* wide screen layout support*/}
      <section className="app-container flex flex-col items-start flex-1 *:basis-full ">
        <div className="flex flex-col items-stretch *:w-full space-y-4">
          <Outlet />
        </div>
      </section>
    </main>
  );
}

export default MainLayout;
