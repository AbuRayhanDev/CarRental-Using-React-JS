import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router'

const Footer = () => {
    return (
        <footer class="px-6 md:px-16 lg:px-24 xl:px-32 mt-60 text-sm text-gray-500">

            <div class="flex flex-wrap items-start justify-between gap-8 pb-6 border-b border-borderColor">
                <div>
                    <Link to='/'>
                        <img src={assets.logo} alt="logo" className='h-8' />
                    </Link>
                    <p class="max-w-80 mt-3">Premium car rental service with a wide selection of luxury and everyday vehicles for all your driving needs.</p>

                    <div className='flex items-center gap-3 mt-6'>
                        <a href="#"><img src={assets.facebook_logo} className='w-5 h-5' alt="" /></a>
                        <a href="#"><img src={assets.instagram_logo} className='w-5 h-5' alt="" /></a>
                        <a href="#"><img src={assets.twitter_logo} className='w-5 h-5' alt="" /></a>
                        <a href="#"><img src={assets.gmail_logo} className='w-5 h-5' alt="" /></a>
                    </div>
                </div>

                <div>
                    <h2 class="font-medium text-base text-gray-800 uppercase">Quick Links</h2>
                    <ul class="mt-3 flex flex-col gap-1.5">
                        <li><a href="#" class="hover:underline transition">Home</a></li>
                        <li><a href="#" class="hover:underline transition">Browse Cars</a></li>
                        <li><a href="#" class="hover:underline transition">List Your Car</a></li>
                        <li><a href="#" class="hover:underline transition">About Us</a></li>
                    </ul>
                </div>

                <div>
                    <h2 class="font-medium text-base text-gray-800 uppercase">Resources</h2>
                    <ul class="mt-3 flex flex-col gap-1.5">
                        <li><a href="#" class="hover:underline transition">Help Center</a></li>
                        <li><a href="#" class="hover:underline transition">Terms of Service</a></li>
                        <li><a href="#" class="hover:underline transition">Privacy Policy</a></li>
                        <li><a href="#" class="hover:underline transition">Insurance</a></li>
                    </ul>
                </div>

                <div>
                    <h2 class="font-medium text-base text-gray-800 uppercase">Contact</h2>
                    <ul class="mt-3 flex flex-col gap-1.5">
                        <li><a href="#" class="hover:underline transition">1234 Luxury Drive</a></li>
                        <li><a href="#" class="hover:underline transition">San Francisco, CA 94107</a></li>
                        <li><a href="#" class="hover:underline transition">+1 234 567890</a></li>
                        <li><a href="#" class="hover:underline transition">info@example.com</a></li>
                    </ul>
                </div>

            </div>

            <div className='flex flex-col md:flex-row gap-2 items-center justify-between py-5'>
                <p>© {new Date().getFullYear()} <a href="https://prebuiltui.com">PrebuiltUI</a>. All rights reserved.</p>
                <ul className='flex items-center gap-4'>
                    <li><a href="#">Privacy</a></li>
                    <li><a href="#">Terms</a></li>
                    <li><a href="#">Sitemap</a></li>
                </ul>
            </div>

        </footer>
    )
}

export default Footer