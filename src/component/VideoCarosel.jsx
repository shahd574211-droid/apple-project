

import { useEffect, useRef, useState } from 'react';
import {hightlightsSlides} from '../constants';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/all';
gsap.registerPlugin(ScrollTrigger);
import gsap from 'gsap';
import { pauseImg, playImg, replayImg } from '../utils';

function VideoCarosel() {

    const videoRef = useRef([]);
    const videoSpanRef = useRef([]);
    const videoDivRef = useRef([]);
    

    const [loadedData,setLoadedData] =  useState([]);
    const [video,setVIdeo] = useState({
        isEnd:false,
        startPlay:false,
        videoId: 0,
        isLastVideo:false,
        isPlaying:false,
    });

    const {isEnd,isLastVideo,startPlay,videoId,isPlaying} = video;

    useGSAP(()=>{
        gsap.to("#slider", {
            transform: `translateX(${-100 * videoId}%)`,
            duration:2,
            ease:"power2.inOut"
        });

        gsap.to("#video",{

        scrollTrigger:{
            trigger:"#video",
            toggleActions: 'restart none none none'
        },    



        onComplete:()=>{
            setVIdeo((el)=>({
                ...el,
                startPlay:true,
                isPlaying:true,
            }))
        }

        })
    },[isEnd,videoId]);

    const handleIndecatorClick = (i)=>{
        
        setVIdeo((el)=>({
            ...el,
            videoId:i,
            isPlaying:true,
            isEnd,
        }))
    }

    const handleProcess  = (type, index)=>{
        switch(type){
            case 'video-end':
                setVIdeo((el)=>({...el , isEnd:true,videoId: index + 1}));
                break;

            case 'video-last':
                setVIdeo((el)=>({...el , isLastVideo:true}));
                break;
                
            case 'video-reset':
                setVIdeo((el)=>({...el , videoId:0, isLastVideo:false}));
                break;
                
            case 'pause':
                setVIdeo((el)=>({...el , isPlaying: !el.isPlaying}));
                break;
                
                
           case 'play':
                setVIdeo((el)=>({...el , isPlaying:!el.isPlaying }));
                break;
                
                
            default:
                return video;    
        }
    }

    const handleLoadedMata = (i ,e) => setLoadedData((el)=>[...el,e]) //4

    useEffect(()=>{

        if(loadedData.length === hightlightsSlides.length) {
            const currentVideo = videoRef.current[videoId];

            if(currentVideo){
                if(!isPlaying){
                    currentVideo.pause();
                }
                else{
                    startPlay && currentVideo.play();
                }
            }
        }

    },[startPlay, videoId, isPlaying, loadedData])


    // 4 duration
    //0-1
    useEffect(()=>{
        let currentProgress = 0;
        let span = videoSpanRef.current; // span tag

        if(span[videoId]){

            let anim = gsap.to(span[videoId], {

                onUpdate: () => {
                    // get the progress of the video
                    const progress = Math.ceil(anim.progress() * 100);

                    if (progress != currentProgress) {
                    currentProgress = progress;

                    // set the width of the progress bar
                    gsap.to(videoDivRef.current[videoId], {
                        width:
                        window.innerWidth < 760
                        ? "10vw" // mobile
                        : window.innerWidth < 1200
                        ? "10vw" // tablet
                        : "4vw", // laptop
                    });

                    // set the background color of the progress bar
                    gsap.to(span[videoId], {
                        width: `${currentProgress}%`,
                        backgroundColor: "white",
                    });
                    }
                },
                onComplete:()=>{
                    if(isPlaying){
                        gsap.to(videoDivRef.current[videoId],{
                            width:'12px'
                        });
                        gsap.to(span[videoId],{
                            width:'#afafaf'
                        });
                    }
                }
            });

            console.log(anim.progress(0.5));

            if(videoId == 0){
                anim.restart();
            }

            const animUpdate = ()=>{
                 anim.progress(
                videoRef.current[videoId].currentTime / hightlightsSlides[videoId].videoDuration
             );
            }
           

            if(isPlaying){
                gsap.ticker.add(animUpdate);
            }
            else{
                gsap.ticker.remove(animUpdate);

            }
            


        }

        


    },[videoId,startPlay]);

    
    
  return (
    <>

    {/* VIDEO CONTAINER */}
    <div className='flex items-center'>

        {hightlightsSlides.map((list,i)=>(
            <div key={list.id} id='slider' className='sm:pr-20 pr-10'>
            <div className='video-carousel_container'>
                <div className='w-full h-full flex-center rounded-3xl overflow-hidden bg-black'>
                    <video
                        id='video'
                        playsInline={true}
                        className={`${list.id === 2 && 'translate-x-44'} 'pointer-events-none'`}
                        preload='auto'
                        muted
                        ref={(el)=> videoRef.current[i] = el}
                        onLoadedMetadata={(el)=>handleLoadedMata(i,el)}
                        onPlay={
                            ()=> setVIdeo((el)=>({...el,isPlaying:true}))
                            }
                        
                        onEnded={
                          ()=> i !== 3 ? handleProcess("video-end",i) : handleProcess("video-last",i)


                        }    
                    >
                        <source src={list.video} type='video/mp4' />
                    </video>
                </div>

                <div className='absolute top-12 left-[5%] z-10'>
                    {
                        list.textLists.map((text,i)=>(
                            <p key={i} className='md:text-2xl text-xl font-medium'>
                                {text}
                            </p>
                        ))
                    }
                </div>
            </div>

        </div>
        ))}

    </div>

    {/* INDECATORS */}
    <div className='relative flex-center mt-10'>
        <div className='flex-center py-5 px-7 bg-gray-300 backdrop-blur rounded-full'>
           {videoRef.current.map(( _ , index)=>(
              <span 
              ref={(el)=>(videoDivRef.current[index] = el)} 
              key={index} className='mx-2 w-3 h-3 bg-gray-200 rounded-full relative cursor-pointer'>
                <span 
                    onClick={()=>handleIndecatorClick(index)}
                 ref={(el)=>(videoSpanRef.current[index] = el)}   
                className='absolute h-full w-full rounded-full'></span>
             </span>
           ))}
        </div>
        <button className='control-btn'>
            <img 
            src={isLastVideo ? replayImg : !isPlaying ? playImg : pauseImg } 
            alt={isLastVideo ? "replay" : !isPlaying ? "play" : "pause"}

            onClick={
                isLastVideo ? ()=> handleProcess("video-reset")
                : !isPlaying ? ()=> handleProcess("play")
                : ()=> handleProcess("pause")
            }
            />
        </button>
    </div>
    
    </>
  )
}

export default VideoCarosel