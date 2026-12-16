import BrowseTopics from '../components/home/BrowseTopics';
import CitySnapshot from '../components/home/CitySnapshot';
import CityUpdates from '../components/home/CityUpdates';
import DirectoryIndex from '../components/home/DirectoryIndex';
import ProjectsHeritage from '../components/home/ProjectsHeritage';
import Hero from '../components/sections/Hero';
import SEO from '../components/SEO';

export default function Home() {
  return (
    <>
      <SEO
        title="Home"
        description="A community guide to Angeles City services, offices, public records, and local heritage."
      />
      <main id="main-content" className="flex-grow">
        <Hero />
        <BrowseTopics />
        <CityUpdates />
        <CitySnapshot />
        <ProjectsHeritage />
        <DirectoryIndex />
      </main>
    </>
  );
}
