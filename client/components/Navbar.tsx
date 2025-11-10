'use client'
import React from 'react';
import Image from 'next/image';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}


const Navbar = ({ activeSection, setActiveSection }: NavbarProps) => {
   return (
     <nav className='flex items-center justify-between px-8 py-4 border-b'>
     {/* logo  */}
      <Image 
      src="/images/AfriKonectLogo.png"
       alt="logo"
       width={250}  
       height={60}       
       />

    {/* navlinks */}
    <div className="flex gap-8">
    <div
    onClick={ () => setActiveSection('hire')}
    
    >
      Hire Freelancers
    </div>
   
   <div  onClick={ () => setActiveSection('findwork')}>
   
      Find Work
   </div>
   </div>

   {/* Auth buttons */}
    <div className="flex gap-4">
      <div className="px-4 py-2">
        Log In
      </div>
      <div className="px-4 py-2 text-green">
        Sign Up
      </div>
    </div>

    
    </nav>

 
        

  );
};

export default Navbar;