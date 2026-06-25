import React from 'react';

export default function TopBar() {
  return (
    <div className="w-full bg-[#111111]/90 text-gray-400 text-[11px] tracking-widest uppercase border-b border-gray-800/40 py-2.5 px-8 flex justify-between items-center z-50 relative">
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-3.5">
          <span className="text-gray-500 font-medium">FOLLOW US:</span>
          <a href="#" className="hover:text-white transition text-xs"><i className="fab fa-linkedin-in"></i></a>
          <a href="#" className="hover:text-white transition text-xs"><i className="fab fa-facebook-f"></i></a>
          <a href="#" className="hover:text-white transition text-xs"><i className="fab fa-twitter"></i></a>
          <a href="#" className="hover:text-white transition text-xs"><i className="fab fa-tumblr"></i></a>
        </div>
        <div className="flex items-center space-x-2 ml-4">
          <i className="fas fa-phone-alt text-gray-500 text-[10px]"></i>
          <span className="tracking-normal font-sans text-gray-300">+216 71 XXX XXX</span>
        </div>
      </div>
      <div>
        <a href="#" className="hover:text-white transition font-bold tracking-widest">LOGIN</a>
      </div>
    </div>
  );
}