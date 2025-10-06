import { Outlet } from "react-router"


interface MainLayoutProps {
}
function MainLayout({  }: MainLayoutProps) {
    return <main className="flex flex-col min-h-screen min-w-screen text-background-dark dark:text-background-light font-display">
        <nav className="bg-blue-500 app-container">
            <p>git-explorer</p>
        </nav>
        {/* wide screen layout support*/}
        <section className="app-container flex flex-col items-start flex-1 bg-background-light dark:bg-background-dark *:basis-full ">
            <p>Eu eiusmod amet consequat et culpa voluptate. Cillum cupidatat ad nulla officia cillum anim mollit occaecat. Incididunt Lorem sint esse ipsum. Officia velit culpa adipisicing enim commodo cupidatat laboris laborum nulla reprehenderit eiusmod occaecat ullamco velit.</p>
            <Outlet/>
        </section>
    </main>
}

export default MainLayout