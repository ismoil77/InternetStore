import React from 'react';
import { FaPhone, FaEnvelope } from 'react-icons/fa';

const Contact = () => {
  return (
    <div className="flex flex-col md:flex-row justify-center items-start p-4 md:p-12 gap-6 bg-gray-50 max-w-7xl mx-auto dark:bg-slate-900 dark:text-white">
      {/* Left section (Call to Us & Write to Us) */}
      <div className="flex flex-col p-6 space-y-6 border border-dashed border-gray-300 rounded-md w-full md:w-1/2">
        <div className="flex flex-col space-y-4">
          <div className="flex items-center space-x-4">
            <div className="bg-red-500 text-white rounded-full p-2">
              <FaPhone className="text-xl" />
            </div>
            <h3 className="text-lg font-semibold">Call To Us</h3>
          </div>
          <p className="text-gray-600">We are available 24/7, 7 days a week.</p>
          <p className="text-gray-600">Phone: +880961122222</p>
        </div>
        <div className="border-t border-gray-200 pt-4"></div> {/* Divider */}
        <div className="flex flex-col space-y-4">
          <div className="flex items-center space-x-4">
            <div className="bg-red-500 text-white rounded-full p-2">
              <FaEnvelope className="text-xl" />
            </div>
            <h3 className="text-lg font-semibold">Write To US</h3>
          </div>
          <p className="text-gray-600">Fill out our form and we will contact you within 24 hours.</p>
          <p className="text-gray-600">Emails: customer@exclusive.com</p>
          <p className="text-gray-600">Emails: support@exclusive.com</p>
        </div>
      </div>

      {/* Right section (Contact Form) */}
      <div className="flex flex-col p-6 border border-dashed border-gray-300 rounded-md w-full md:w-1/2">
        <form className="flex flex-col space-y-4">
          {/* Flex row for Name, Email, Phone on desktop */}
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Name"
              className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <input
              type="tel"
              placeholder="Phone"
              className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>
          <textarea
            placeholder="Your Message"
            rows="6"
            className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
          ></textarea>
          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-red-500 text-white py-3 px-6 rounded-md font-semibold hover:bg-red-600 transition-colors duration-300"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;