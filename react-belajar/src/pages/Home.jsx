import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import About from '../components/About';
import Skills from '../components/Skills';
import GithubStats from '../components/GithubStats';
import Services from '../components/Services';
import Learning from '../components/Learning';

function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Skills />
      <GithubStats />
      <Services />
      <Learning />
      </>
  );
}

export default Home;