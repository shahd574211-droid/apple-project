import React, { useRef } from 'react'
import { exploreVideo,explore1Img,explore2Img } from '../utils';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

function Featured() {
    const videoRef = useRef();


    useGSAP(()=>{
        gsap.to('#exploreVideo',{
            scrollTrigger:{
                trigger:"#exploreVideo",
                toggleActions:'play pause reverse restart ',
            },
            onComplete: ()=>{
                videoRef.current.play()
            }
        });

        gsap.to("#featured_title",{y:0, opacity:1})

        gsap.to(".ahmed",{
            y:0,
            opacity:1,
            ease:"power2.inOut",
            duration:1
        });

        gsap.to(".ahmed-text",{y:0,opacity:1,ase:"power2.inOut",duration:1})
    },[])
  return (
    <section className='h-full common-padding bg-zinc relative overflow-hidden'>
        <div className='screen-max-width'>   
            {/* TITLE */}
                <div>
                    <h1 id='featured_title' className='section-heading'>Explore the full story.</h1>
                </div>

            {/* Effects  */}

            <div className='flex flex-col justify-center items-center overflow-hidden'>
                   <div className='mt-32 mb-24 pl-24'>
                         <h2 className='text-5xl lg:text7xl font-semibold'>iPhone</h2>
                        <h2 className='text-5xl lg:text7xl font-semibold'>Forged in titanium</h2>
                   </div>


                <div className='flex-center flex-col sm:px-10'>
                    <div className='relative h-[50vh] w-full flex items-center'>
                        <video 
                        playsInline 
                        id='exploreVideo' 
                        className='w-full h-full object-center object-cover' 
                        muted
                        autoPlay 
                        ref={videoRef}
                        preload='none'
                        >
                            <source src={exploreVideo} type='video/mp4' />
                        </video>
                    </div>

                    <div className='flex flex-col w-full relative'>
                        <div className='feature-video-container'>
                            <div className='overflow-hidden flex-1 h-[50vh]'>
                                <img src={explore1Img} alt="titanum" className='feature-video ahmed' />
                            </div>
                            <div className='overflow-hidden flex-1 h-[50vh]'>
                                <img src={explore2Img} alt="titanum" className='feature-video ahmed' />
                            </div>
                        </div>
                    </div>



                    <div className='feature-text-container'>
                        <div className='flex-1 flex-center'>
                            <p className='feature-text ahmed-text'> iPhone 15 Pro is
                                <span className='text-white'>
                                    the first iPhone to feature an aerospace-grade titanium design
                                </span>
                                using the same alloy that spacecrafts use for missions to Mars.
                            </p>
                        </div>
                         <div className='flex-1 flex-center'>
                            <p className='feature-text ahmed-text'> 
                                                   Titanium has one of the best strength-to-weight ratios of any metal, making these our {' '}

                                <span className='text-white'>
                      lightest Pro models ever.

                                </span>
                      You'll notice the difference the moment you pick one up.

                            </p>
                        </div>
                        
                    </div>




               </div>
            </div>

        </div>
    </section>
  )
}

export default Featured