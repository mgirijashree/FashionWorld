import Button from '../components/Button';
import { useNavigate } from 'react-router-dom';

function Hero() {

    const navigate = useNavigate();
    
  return (
    <section className="grid md:grid-cols-2 items-center px-6 md:px-12 py-10 ">
      
      {/* Left Content */}
      <div className="text-center md:text-left">
        <h2 className="text-4xl md:text-6xl font-bold text-gray-600 leading-tight">
          Elevate Your Style This Season
        </h2>

        <p className="text-gray-400 text-base md:text-lg mt-6 leading-8 max-w-lg mx-auto md:mx-0">
          Discover our new collection of premium fashion pieces
          designed for the modern connoisseur.
        </p>

        <div className="mt-8">
          <Button
            onClick={() => navigate('/checkout')}
            className="px-8 py-4 text-xl"
          >
            Go To Shop
          </Button>
        </div>
      </div>

      {/* Right Images: Hidden on mobile, shown on md screens and up */}
      <div className="hidden md:flex justify-center items-start gap-5 mt-10 md:mt-0">
        <img src="src/assets/images/Hero1.jpg" alt="Style 1" className="w-[150px] lg:w-[180px] mt-20 rounded-xl object-cover" />
        <img src="src/assets/images/Hero2.jpg" alt="Style 2" className="w-[150px] lg:w-[180px] mt-0 rounded-xl object-cover" />
        <img src="src/assets/images/Hero3.jpg" alt="Style 3" className="w-[150px] lg:w-[180px] mt-20 rounded-xl object-cover" />
        <img src="src/assets/images/Hero4.jpg" alt="Style 4" className="w-[150px] lg:w-[180px] mt-0 rounded-xl object-cover" />
      </div>
      

      {/* Mobile Version: Visible only on small screens */}
<div className="md:hidden block mt-8">
  <img src="src/assets/images/Hero1.jpg" className="w-full rounded-xl" />
</div>
    </section>
  );
}

export default Hero;