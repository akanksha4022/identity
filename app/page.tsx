import Hero from "@/components/Hero"
import Project from "@/components/Project";
import TechStack from "@/components/TechStack";
import Footer from "@/components/Footer";

export default function home(){
    return (
    <main>
        <Hero />
        <Project />
        <TechStack />
        <Footer />
    </main>
    )
}