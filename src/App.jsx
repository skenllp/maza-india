import { MotionConfig } from 'framer-motion';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import Menu from './components/Menu.jsx';
import Why from './components/Why.jsx';
import Reviews from './components/Reviews.jsx';
import Gallery from './components/Gallery.jsx';
import Inside from './components/Inside.jsx';
import Team from './components/Team.jsx';
import Instagram from './components/Instagram.jsx';
import Visit from './components/Visit.jsx';
import Footer from './components/Footer.jsx';
import ActionBar from './components/ActionBar.jsx';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Menu />
        <Inside />
        <Why />
        <Team />
        <Gallery />
        <Reviews />
        <Instagram />
        <Visit />
      </main>
      <Footer />
      <ActionBar />
    </MotionConfig>
  );
}
