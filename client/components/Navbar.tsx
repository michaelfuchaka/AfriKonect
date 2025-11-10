'use client'
import Image from 'next/image';
import React, {useState} from 'react';


interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}


const Navbar = ({ activeSection, setActiveSection }: NavbarProps) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
   return (
     <nav className='flex items-center justify-between px-8 py-4 border-b bg-white border-gray-200 '>
     {/* logo  */}
      <Image 
      src="/images/AfriKonectLogo.png"
       alt="logo"
       width={250}  
       height={60}       
       />

    {/* navlinks */}
    <div className="flex gap-8 cursor-pointer text-gray-700 ">
    <div
    onClick={ () => {
      setActiveSection('hire');
      setIsDropdownOpen(!isDropdownOpen);
    }}
    >
      Hire Freelancers
     <span className={`transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}>
      ▼
    </span>
    </div>
   
   <div  onClick={ () => setActiveSection('findwork')}>
   
      Find Work
   </div>
   </div>

   {/* Auth buttons */}
    <div className="flex gap-4">
      <div className="px-4 py-2  text-gray-900 hover:text-green-600 cursor-pointer font-medium text-lg">
        Log In
      </div>
      <div className="px-4 py-2  text-green-600 font-bold cursor-pointer hover:text-green-700 text-lg">
        Sign Up
      </div>
    </div>

    
    </nav>

 
        

  );
};

export default Navbar;