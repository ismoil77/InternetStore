import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import GroupIcon from '@mui/icons-material/Group';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { Link, Outlet, useLocation } from 'react-router-dom';
import ThemeSwithcher from '../components/themeSwitcher';
import UserMenu from '../components/UserDrop';
import { useState, useEffect } from 'react';

const Layout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="dark:bg-gray-900  dark:text-white min-h-screen flex flex-col">
      {/* Header */}
      <header
        className={`py-4 sticky top-0 z-40 bg-white dark:bg-gray-900 transition-all ${
          isScrolled ? 'shadow-md' : ''
        }`}
      >
        <div className="w-[90%] mx-auto flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center text-lg font-bold">
            <img className="dark:invert h-15  w-auto" src="./iconFastCar.svg" alt="Logo" />
          </div>

          {/* Desktop Nav */}
          <nav className="hidden max-sm:hidden md:flex items-center gap-6 text-[20px]">
            <Link to="/" className="hover:underline">Home</Link>
            <Link to="/contact" className="hover:underline">Contact</Link>
            <Link to="/about" className="hover:underline">About</Link>
            <Link to="/login" className="hover:underline">Log In</Link>
          </nav>

          {/* Search + Icons */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="hidden max-sm:hidden sm:flex items-center bg-gray-100 pr-2 rounded dark:bg-gray-800">
              <input
                type="text"
                placeholder="Search..."
                className="h-9 px-3 text-sm dark:bg-gray-800 text-slate-600 rounded focus:outline-none"
              />
              <SearchIcon fontSize="medium" />
            </div>

            {/* Icons */}
            <div className="hidden max-sm:hidden sm:flex items-center gap-3">
              <Link to={'/whishlist'}><FavoriteBorderIcon /></Link>
              <Link to="/carts"><ShoppingCartOutlinedIcon /></Link>
              <Link to="/profiles"><GroupIcon /></Link>
              <UserMenu />
              <ThemeSwithcher />
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(true)}
              className="md:hidden p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full"
            >
					
              <MenuIcon />
            </button>
				<button  className="md:hidden p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full">
<Link to="/carts"><ShoppingCartOutlinedIcon /></Link>
				</button>
				<button  className="md:hidden p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full">
<Link to="/profiles"><GroupIcon /></Link>
				</button>
				
              
          </div>
        </div>
      </header>

      {/* Drawer */}
      <div
        className={`fixed  inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out md:hidden ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } w-64 bg-white dark:bg-gray-900 shadow-lg flex flex-col`}
      >
        {/* Drawer Header */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
          <h3 className="text-xl font-bold">Menu</h3>
          <button onClick={() => setIsMenuOpen(false)}>
            <CloseIcon />
          </button>
        </div>

        {/* Drawer Content */}
        <nav className="flex-1 p-4  space-y-6">
          <ul className="space-y-4">
            <li><Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link></li>
            <li><Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link></li>
            <li><Link to="/about" onClick={() => setIsMenuOpen(false)}>About</Link></li>
            <li><Link to="/login" onClick={() => setIsMenuOpen(false)}>Log In</Link></li>
          </ul>

          <div className="pt-4 border-t border-gray-200 dark:border-gray-700 space-y-4">
            <div className="flex items-center gap-3"><Link to={'/whishlist'}><FavoriteBorderIcon /></Link>Favorites</div>
            <Link to="/carts" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3"><ShoppingCartOutlinedIcon /> Cart</Link>
            <Link to="/profiles" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3"><GroupIcon /> Profile</Link>
            <UserMenu />
            <ThemeSwithcher />
          </div>
        </nav>
      </div>

      {/* Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        ></div>
      )}

      {/* Main */}
      <main className="flex-1 w-[90%] mx-auto ">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-black text-white pt-10 pb-6 mt-10">
        <div className="w-[90%] mx-auto grid max-sm:grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Column 1 */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Exclusive</h3>
            <p className="text-gray-300 mb-3">Get 10% off your first order</p>
            <div className="flex border border-gray-400 rounded">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-transparent text-white px-2 py-2 w-full focus:outline-none"
              />
              <button className="px-3 hover:text-gray-300">→</button>
            </div>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="text-lg font-semibold mb-3">Support</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>111 Bijoy sarani, Dhaka</li>
              <li>exclusive@gmail.com</li>
              <li>+88015-88888-9999</li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="text-lg font-semibold mb-3">Account</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/products">Shop</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h4 className="text-lg font-semibold mb-3">Quick Link</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>Privacy Policy</li>
              <li>Terms of Use</li>
              <li>FAQ</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-800 pt-4 text-center text-gray-400 text-xs">
          © 2025 Exclusive. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
