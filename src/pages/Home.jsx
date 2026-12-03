import Hero from '../components/Hero';
import Solutions from '../components/Solutions';
import Clients from '../components/Clients';
import Products from '../components/Products';
import BuiltForYou from '../components/BuiltForYou';
import Testimonials from '../components/Testimonials';
import Blog from '../components/Blog';
import FAQ from '../components/FAQ';
import SeoCopy from '../components/SeoCopy';


const Home = () => {
  return (
    <main id="home-page">
      <Hero />
      <Solutions />
      <Clients />
      <Products />
      <BuiltForYou />
      <Testimonials />
      <Blog />
      <FAQ />
      <section className="section seo-copy-wrap">
        <div className="container">
          <div className="section-label">NexCrest IT LLP</div>
          <SeoCopy topics={['brand', 'locations', 'software']} />
        </div>
      </section>
    </main>
  );
};

export default Home;
