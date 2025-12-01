
import { useGSAP } from "@gsap/react";
import { chipImg } from "../utils";
import { frameVideo,frameImg } from "../utils";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger);

const HowItsWork = ()=>{


    useGSAP(()=>{

        gsap.to(".g_fadeIn",{

            scrollTrigger:{
                trigger:".g_fadeIn",
                toggleActions:"restart reverse restart reverse",
                start:"top 90%",
                markers:false
            },

            opacity:1,
            y:0,
            duration:1,
            ease:"power2.inOut"
        })
    },[])

    return (
        <section className="common-padding">
            <div className="screen-max-width">
                <div id='chip' className="flex-center w-full my-20">
                    <img src={chipImg} alt="chipImg" width={180} height={180} />
                </div>

                <div className="flex flex-col items-center">
                    <h2 className="hiw-title">
                        A17 Pro Chip <br /> A Monster Win For Gaming
                    </h2>
                    <p className="hiw-subtitle">
                        It's here. The biggest redesign in the history of Apple GPUs.
                    </p>
                    
                </div>

                <div className="mt-10 md:mt-20 mb-14">

                    <div className="relative h-full flex-center">
                        <div className="overflow-hidden">
                            <img 
                            src={frameImg} alt="Frame-Iphone" 
                            className="bg-transparent relative z-10"
                            />
                        </div>
                        <div className="hiw-video">
                            <video 
                            className="pointer-events-none" 
                            playsInline 
                            preload="none" 
                            muted
                            autoPlay
                            >
                                <source  src={frameVideo} type="video/mp4"/>
                            </video>
                        </div>
                    
                    </div>

                </div>

                

                <div className="hiw-text-container mt-6">
                    <div className="flex flex-1 justify-center flex-col">
                        <p className="hiw-text g_fadeIn">
                            A17 Pro is an entirely new class of iPhone chip that delivers our {' '}
                            <span className="text-white">
                                best graphic performance by far
                            </span>

                        </p>
                        <p className="hiw-text g_fadeIn">
                            Mobile {' '}
                            <span className="text-white">
                                games will look and feel so immersive
                            </span>
                            with incredibly detailed environments and characters.
                        </p>
                    </div>
                    <div className="flex flex-1 justify-center flex-col g_fadeIn">
                        <p className="hiw-text">NEW</p>
                        <p className="hiw-bigtext">Pro-Class GPU</p>
                        <p className="hiw-text">with 6 cores</p>
                    </div>
                </div>


            </div>

            
        </section>
    )
}


export default HowItsWork;