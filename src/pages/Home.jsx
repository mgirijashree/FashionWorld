import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import Discount from "../components/Discount";
import Trending from "../components/Trending";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

function Home() {
  return (
    <div className=" overflow-x-hidden">
      
      <Hero />
      <Categories />
      <Discount />
      <Trending />
      <Newsletter />
      
    </div>
  );
}

export default Home;