import React from 'react';
import { Facebook, Instagram, MessageCircle, Music, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  const socialLinks = [
    { icon: Facebook, href: 'https://web.facebook.com/profile.php?id=61581638992319', label: 'Facebook' },
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
    { icon: MessageCircle, href: 'https://wa.me/923350053051', label: 'WhatsApp' },
    // { icon: Music, href: 'https://tiktok.com', label: 'TikTok' },
    { icon: Youtube, href: 'https://youtube.com', label: 'YouTube' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-pink-400">HamRaah</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Your trusted companion in fashion. Discover elegant women's clothing that celebrates Pakistani heritage with contemporary style.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-pink-400 transition-colors duration-200"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">About Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Size Guide</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Shipping Info</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Returns & Exchange</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Track Your Order</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Stitched Suits</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Unstitched Fabric</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">New Arrivals</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Sale Items</a></li>
              {/* <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Accessories</a></li> */}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Us</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-pink-400 mt-0.5 flex-shrink-0" />
                <span className="text-gray-300">Islamabad, Pakistan</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-pink-400" />
                <span className="text-gray-300">+92-335-0053051</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-pink-400" />
                <span className="text-gray-300">hamraahcollection@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              © 2025 HamRaah. All rights reserved. Made with ❤️ for Pakistani fashion.
            </p>
            <div className="flex items-center space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-pink-600 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm">Free shipping on orders over PKR 5,000 | Call: +92-335-0053051</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;