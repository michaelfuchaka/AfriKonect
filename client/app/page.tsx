'use client' 
import React from 'react';
import  Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {useState} from 'react';




export default function Home() {
    const[activeSection, setActiveSection] = useState('hire');
     
  return (
   
    <main>
      
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />  
         {/*  nav links content */}
        {/* <section>
   {activeSection === 'hire' ?(
    <div>
       <h1>Hire the best freelancers</h1>
          <p>Find talent...</p>
    </div>
   ): (
       <div>
         <h1>Find your next job</h1>
         <p>Browse opportunities...</p>
       </div>
     )}      
    </section> */}

      {/* Hero section */}
    <section 
     className="flex justify-center relative bg-cover bg-center min-h-[60vh] md:min-h-[80vh]
     rounded-t-2xl overflow-hidden px-4 md:px-8"
     style={{ backgroundImage: "url('/images/AfriKonectherosection.png')" }}
  >
    
      <div className='overlay text-center mt-20 '>
        <h1 className=' text-3xl  md:text-4xl lg:text-5xl
                     font-semibold text-[#FFFFFF]  mb-4  '>
          Connecting Africa&apos;s best talent <br />with the world
          </h1>
       <p className=' text-2xl md:text-3xl lg:text-4xl
              text-[#E8DCC8]'>
        Whether you&apos;re hiring or freelancing, <br />opportunities start here.
        </p>
    </div>
    </section>
     <Footer />
    </main>
  );
}
