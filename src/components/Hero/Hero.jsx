import React from 'react'
import Button from '../Button/Button'

const Hero = () => {
  return (
    <section className="min-h-screen flex">
      <div className="flex w-full px-10">
        {/* Left Section - Main Visual and Text Overlay (70% width) */}
        <div className="w-[70%] relative bg-gradient-to-br from-blue-900/80 to-black/80 bg-contain bg-center bg-no-repeat" 
             style={{backgroundImage: "url('/src/assets/heroImage.jpg')"}}>
          <div className="w-full h-full flex items-center p-16">
            <div className="max-w-2xl text-white">
              <p className="text-sm font-semibold tracking-wider uppercase mb-4 text-blue-200">
                CALLIX CLOUD DIALER & CAMPAIGN MANAGEMENT
              </p>
              <h1 className="text-5xl font-bold leading-tight mb-6">
                Cloud Dialer + Voice + STIR/Shaken
              </h1>
              <p className="text-lg leading-relaxed mb-8 opacity-90">
                We partner with market leaders and offer fresh perspectives to help you find and select the best contact-center technology solutions.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Button variant="primary">
                  Explore Services
                </Button>
                <Button variant="secondary">
                  VICIdial Hosting
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Information and Statistics (30% width) */}
        <div className="w-[30%] flex flex-col">
          {/* Top Part - Black Background (30% of right section) */}
          <div className="h-[30%] bg-gray-900 text-white p-8 flex flex-col justify-center space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-gray-700 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" fill="white"/>
                </svg>
              </div>
              <p className="text-sm leading-relaxed">
                Full suite of integrated features to manage every aspect of your voice campaigns.
              </p>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-gray-700 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" fill="white"/>
                </svg>
              </div>
              <p className="text-sm leading-relaxed">
                More cost-effective than building and maintaining your own on-premises infrastructure.
              </p>
            </div>
          </div>

          {/* Bottom Part - Blue Background (70% of right section) */}
          <div className="h-[70%] bg-blue-600 text-white p-8 flex flex-col justify-center space-y-8">
            <div className="text-center">
              <h2 className="text-5xl font-bold mb-2">28k</h2>
              <p className="text-sm leading-relaxed opacity-90">
                Clients Trust Callix Cloud Dialer & Voice Solutions
              </p>
            </div>
            <div className="text-center">
              <h2 className="text-5xl font-bold mb-2">96%</h2>
              <p className="text-sm leading-relaxed opacity-90">
                Customers Are Satisfied with Our Platform
              </p>
            </div>
            <Button variant="white" className="mt-4">
              Free Contact Center Consulting
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
