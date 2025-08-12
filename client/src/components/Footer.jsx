import React from 'react';
import {assets} from '../assets/assets';
const Footer = () => {
    return(
       <div className='text-gray-500/80 pt-8 px-6 md:px-16 lg:px-24 xl:px-32'>
            <div className='flex flex-wrap justify-between items-start  gap-8 pb-6 
             border-borderColor border-b'>
                <div>
                    <img src={assets.logo} alt="logo" className='mb-4 h-8 md:h-9' />
                    <p className='max-w-80 mt-3'>
                        Premium car rental servie with a wide selection of luxury and everyday vehicles for all yout driving needs.
                    </p>
                    <div className='flex items-center gap-3 mt-6'>
                        <a href="#" ><img src={assets.facebook_logo} className='h-5 w-5' alt=""/></a>
                        <a href="#" ><img src={assets.instagram_logo} className='h-5 w-5' alt=""/></a>
                        <a href="#" ><img src={assets.twitter_logo} className='h-5 w-5' alt=""/></a>
                        <a href="#" ><img src={assets.gmail_logo} className='h-5 w-5' alt=""/></a>
                    </div>
                </div>

                <div>
                    <h2 className='text-base font-medium text-gray-800 uppercase'>Quick Links</h2>
                    <ul className='mt-3 flex flex-col gap-1.5'>
                        <li><a href="#">Home</a></li>
                        <li><a href="#">Browse Cars</a></li>
                        <li><a href="#">List Your Car</a></li>
                        <li><a href="#">About Us</a></li>
                    </ul>
                </div>

                
                <div>
                    <h2 className='text-base font-medium text-gray-800 uppercase'>Resources</h2>
                    <ul className='mt-3 flex flex-col gap-1.5'>
                        <li><a href="#">Help Center</a></li>
                        <li><a href="#">Terms of Service</a></li>
                        <li><a href="#">Privacy Policy</a></li>
                        <li><a href="#">Insurance</a></li>
                    </ul>
                </div>

                 
                <div>
                    <h2 className='text-base font-medium text-gray-800 uppercase'>Contact</h2>
                    <ul className='mt-3 flex flex-col gap-1.5'>
                        <li>1234 Luxury Drive</li>
                        <li>San fRANSICO,CA 94107</li>
                        <li>+! 232 3434324</li>
                        <li>info@example.com</li>
                    </ul>
                </div>
                
            <div className='flex flex-col md:flex-row gap-2 items-center justify-between py-5'>
                <p>© {new Date().getFullYear()}  All rights reserved.</p>
                <ul className='flex items-center gap-4'>
                    <li><a href="#">Privacy</a></li>
                    <li>|</li>
                    <li><a href="#">Terms</a></li>
                    <li>|</li>
                    <li><a href="#">Cookies</a></li>
                </ul>
            </div>
        </div>
    </div>
    )
}
export default Footer;