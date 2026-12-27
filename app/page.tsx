import About from '@/components/About';
import Achievements from '@/components/Achievements';
import Experience from '@/components/Experience';
import Interests from '@/components/Interests';
import SideNav from '@/components/SideNav';
import Skills from '@/components/Skills';

export default function Home() {
  return (
    <>
      <SideNav />
      <main className="container-fluid p-0">
        <About />
        <hr className="m-0" />
        <Skills />
        <hr className="m-0" />
        <Experience />
        <hr className="m-0" />
        <Interests />
        <hr className="m-0" />
        <Achievements />
      </main>
    </>
  );
}
