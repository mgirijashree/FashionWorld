import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa';


function Footer() {
  return (
    <footer className="bg-[#1f1f1f] text-white px-20 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14">
        <div>
          <h1 className="text-3xl font-bold mb-6">LUXE.</h1>

          <p className="text-gray-300 text-xl leading-7">
            Premium fashion for the modern connoisseur.
            Elevate your style with our curated collections.
          </p>

          <div className="flex gap-5 mt-8 text-white">
            <a href="https://facebook.com" className="w-12 h-12 flex items-center justify-center bg-gray-600 rounded-full hover:bg-blue-600 transition-colors">
              <FaFacebook size={24} />
            </a>
            <a href="https://instagram.com" className="w-12 h-12 flex items-center justify-center bg-gray-600 rounded-full hover:bg-pink-600 transition-colors">
              <FaInstagram size={24} />
            </a>
            <a href="https://twitter.com" className="w-12 h-12 flex items-center justify-center bg-gray-600 rounded-full hover:bg-sky-500 transition-colors">
              <FaTwitter size={24} />
            </a>
            <a href="https://linkedin.com" className="w-12 h-12 flex items-center justify-center bg-gray-600 rounded-full hover:bg-blue-700 transition-colors">
              <FaLinkedin size={24} />
            </a>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-6">Shop</h2>

          <ul className="space-y-1 text-gray-500 text-lg">
            <li>Women</li>
            <li>Men</li>
            <li>Accessories</li>
            <li>New Arrivals</li>
            <li>Sale</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-6">Help</h2>

          <ul className="space-y-1 text-gray-500 text-lg">
            <li>Customer Service</li>
            <li>My Account</li>
            <li>Find a Store</li>
            <li>Shipping & Returns</li>
            <li>FAQ</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-6">About</h2>

          <ul className="space-y-1 text-gray-500 text-lg">
            <li>Our Story</li>
            <li>Careers</li>
            <li>Corporate Responsibility</li>
            <li>Press</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;