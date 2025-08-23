import React from 'react';
import { FaTruck, FaHeadphones, FaMoneyBillWave, FaLinkedin, FaTwitter } from 'react-icons/fa';

const About = () => {
  // Replace with actual image paths or URLs
  const storyImage = "https://images.unsplash.com/photo-1574375661138-032906d4e511?ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80";
  const tomCruiseImage = "../public/Frame 874.svg";
  const emmaWatsonImage = "../public/Frame 874.svg";
  const willSmithImage = "../public/Frame 874.svg";

  return (
    <div className="container mx-auto px-4 md:px-8 lg:px-16 py-12">
      
      {/* Our Story Section */}
      <div className="flex flex-col md:flex-row items-center md:items-start mb-24 md:space-x-12">
        <div className="md:w-1/2 mb-8 md:mb-0">
          <h2 className="text-4xl font-semibold mb-6">Our Story</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Launched in 2015, Exclusive, in partnership with Aris's premier online shopping 
            marketplace, has been an active presence in Bangladesh. Supported by a wide range 
            of tailored marketing, data, and service solutions, Exclusive has 10,500 sellers 
            and 3 million customers across the region.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Exclusive has more than 1 million products to offer, growing at a very fast rate. 
            Exclusive offers a diverse assortment in categories ranging from consumer electronics 
            to fashion.
          </p>
        </div>
        <div className="md:w-1/2">
          <img
            src='../public/Side Image.svg'
            alt="Our Story"
            className="w-full h-auto object-cover rounded"
          />
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
        {/* Stat 1 */}
        <div className="flex flex-col items-center justify-center p-6 border border-gray-200 rounded-lg text-center shadow-sm">
          <div className="bg-black text-white rounded-full p-3 mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H14.25m-2.25 0H12a2.25 2.25 0 0 0-2.25 2.25V21M7.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H8.25m-2.25 0h2.25m-2.25 0h-1.5a2.25 2.25 0 0 1-2.25-2.25V12a9 9 0 0 1 9-9h1.5a9 9 0 0 1 9 9v6.75a2.25 2.25 0 0 1-2.25 2.25h-1.5m-15 0h1.5" />
            </svg>
          </div>
          <p className="text-2xl font-bold">10.5k</p>
          <p className="text-gray-600">Sellers active on our site</p>
        </div>
        
        {/* Stat 2 */}
        <div className="flex flex-col items-center justify-center p-6 bg-red-500 text-white rounded-lg text-center shadow-lg">
          <div className="bg-white text-red-500 rounded-full p-3 mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818 9.072-3.636c.66-.264 1.33-.396 2-.396h.047c.563 0 1.077.292 1.345.741l2.073 3.455a1.5 1.5 0 0 1 .52 1.39l-1.373 5.492c-.17.68-.813 1.096-1.5.926l-3.344-.836c-.68-.17-1.096-.813-.926-1.5l.836-3.344a1.5 1.5 0 0 1 1.39-.52z" />
            </svg>
          </div>
          <p className="text-2xl font-bold">33k</p>
          <p>Monthly Product Sale</p>
        </div>
        
        {/* Stat 3 */}
        <div className="flex flex-col items-center justify-center p-6 border border-gray-200 rounded-lg text-center shadow-sm">
          <div className="bg-black text-white rounded-full p-3 mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          </div>
          <p className="text-2xl font-bold">45.5k</p>
          <p className="text-gray-600">Customer active in our site</p>
        </div>
        
        {/* Stat 4 */}
        <div className="flex flex-col items-center justify-center p-6 border border-gray-200 rounded-lg text-center shadow-sm">
          <div className="bg-black text-white rounded-full p-3 mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a6.75 6.75 0 0 0 6.75 6.75h1.5a.75.75 0 0 0 .75-.75v-3.75a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 0 .75.75h1.5a6.75 6.75 0 0 0 6.75-6.75v-1.5a.75.75 0 0 1 .75-.75h3.75a.75.75 0 0 0 .75-.75v-1.5a.75.75 0 0 0-.75-.75h-3.75a.75.75 0 0 1-.75-.75V1.5a.75.75 0 0 0-.75-.75h-1.5a.75.75 0 0 0-.75.75v3.75a.75.75 0 0 1-.75.75h-3a.75.75 0 0 1-.75-.75V1.5a.75.75 0 0 0-.75-.75h-1.5a.75.75 0 0 0-.75.75V6a.75.75 0 0 1-.75.75h-3.75a.75.75 0 0 0-.75.75v1.5a.75.75 0 0 0 .75.75h3.75a.75.75 0 0 1 .75.75V13a.75.75 0 0 1 .75.75h1.5a.75.75 0 0 1 .75-.75v-3.75a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V17a.75.75 0 0 1-.75.75H1.5a.75.75 0 0 0-.75.75V19a.75.75 0 0 0 .75.75H2.25Z" />
            </svg>
          </div>
          <p className="text-2xl font-bold">25k</p>
          <p className="text-gray-600">Annual gross sale on our site</p>
        </div>
      </div>

      {/* Team Section */}
      <div className="flex flex-col items-center mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Tom Cruise */}
          <div className="flex flex-col items-center text-center">
            <img src={tomCruiseImage} alt="Tom Cruise" className="w-64 h-64 object-cover rounded-lg mb-4" />
            <h4 className="text-xl font-semibold">Tom Cruise</h4>
            <p className="text-gray-600 mb-2">Founder & Chairman</p>
            <div className="flex space-x-4 text-gray-500">
              <FaTwitter className="text-lg hover:text-blue-400" />
              <FaLinkedin className="text-lg hover:text-blue-700" />
            </div>
          </div>
          
          {/* Emma Watson */}
          <div className="flex flex-col items-center text-center">
            <img src={emmaWatsonImage} alt="Emma Watson" className="w-64 h-64 object-cover rounded-lg mb-4" />
            <h4 className="text-xl font-semibold">Emma Watson</h4>
            <p className="text-gray-600 mb-2">Managing Director</p>
            <div className="flex space-x-4 text-gray-500">
              <FaTwitter className="text-lg hover:text-blue-400" />
              <FaLinkedin className="text-lg hover:text-blue-700" />
            </div>
          </div>

          {/* Will Smith */}
          <div className="flex flex-col items-center text-center">
            <img src={willSmithImage} alt="Will Smith" className="w-64 h-64 object-cover rounded-lg mb-4" />
            <h4 className="text-xl font-semibold">Will Smith</h4>
            <p className="text-gray-600 mb-2">Product Designer</p>
            <div className="flex space-x-4 text-gray-500">
              <FaTwitter className="text-lg hover:text-blue-400" />
              <FaLinkedin className="text-lg hover:text-blue-700" />
            </div>
          </div>
        </div>
      </div>
      
      {/* Services Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Service 1 */}
        <div className="flex flex-col items-center text-center p-6">
          <div className="bg-black text-white rounded-full p-4 mb-4">
            <FaTruck className="text-3xl" />
          </div>
          <h4 className="text-lg font-semibold mb-1">FREE AND FAST DELIVERY</h4>
          <p className="text-gray-600">Free delivery for all orders over $140</p>
        </div>
        
        {/* Service 2 */}
        <div className="flex flex-col items-center text-center p-6">
          <div className="bg-black text-white rounded-full p-4 mb-4">
            <FaHeadphones className="text-3xl" />
          </div>
          <h4 className="text-lg font-semibold mb-1">24/7 CUSTOMER SERVICE</h4>
          <p className="text-gray-600">Friendly 24/7 customer support</p>
        </div>
        
        {/* Service 3 */}
        <div className="flex flex-col items-center text-center p-6">
          <div className="bg-black text-white rounded-full p-4 mb-4">
            <FaMoneyBillWave className="text-3xl" />
          </div>
          <h4 className="text-lg font-semibold mb-1">MONEY BACK GUARANTEE</h4>
          <p className="text-gray-600">We return money within 30 days</p>
        </div>
      </div>
    </div>
  );
};

export default About;