import { useGSAP } from '@gsap/react'
import { Canvas } from '@react-three/fiber';
import gsap from 'gsap'
import React, { useEffect, useRef, useState } from 'react'
import { View } from '@react-three/drei';
import ModelView from './ModelView';
import {yellowImg} from '../utils';
import * as THREE from 'three';

import {models,sizes} from '../constants/index'
import { animateWithGsapTimeline } from '../utils/animations';

function Model() {
    console.log(models)

    // vars

    const [size,setSize]= useState("small");
    const [model,setModel] = useState({
        title: 'iPhone 15 Pro in Natural Titanium',
        color: ['#8F8A81', '#FFE7B9', '#6F6C64'],
        img:yellowImg
    });
    const cameraControlsSmall = useRef();
    const cameraControlsLarge = useRef();

    const small = useRef(new THREE.Group());
    const large = useRef(new THREE.Group());

    const [smallRotation, setSmallRotation] = useState(0);
    const [largeRotation, setLargeRotation] = useState(0);


    // hooks

    const tl = gsap.timeline();
    useEffect(()=>{

        if(size === 'large'){
           animateWithGsapTimeline(tl,small,smallRotation,"#view1","#view2",{
            transform: 'translateX(-100%)',
            duration:2,
           })
        }
        if(size === 'small'){
           animateWithGsapTimeline(tl,large,largeRotation,"#view2","#view1",{
            transform: 'translateX(0)',
            duration:2,
           })
        }


    },[size])




    // TITLE ANIMATION
    useGSAP(()=>{
        gsap.to("#heading",{y:0, opacity:1})
    });


  return (
    <section className='common-padding'>
        <div className='screen-max-width'>
            <h1 id='heading' className='section-heading'>
                Take a Closer look
            </h1>

            <div className='flex flex-col items-center mt-5'>
                {/* 3d Model Canvas */}
                <div className='w-full h-[75vh] md:[h-90vh] overflow-hidden relative'>

                      {/* MODEL VIEW */}

                      <ModelView 
                        index={1}
                        gsapType="view1"
                        groupRef={small}
                        controllRef={cameraControlsSmall}
                        item={model}
                        size={size}
                      />
                       <ModelView 
                        index={2}
                        gsapType="view2"
                        groupRef={large}
                        controllRef={cameraControlsLarge}
                        item={model}
                        size={size}
                      />

                    


                    <Canvas 
                    className='w-full h-full'
                    style={{
                        position:"fixed",
                        top:0,
                        left:0,
                        right:0,
                        bottom:0,
                        overflow:'hidden'
                    }}
                    eventSource={document.querySelector("#root")}
                    >
                        <View.Port />
                    </Canvas>

                </div>

                {/* actions */}
                <div className='mx-auto w-full'>
                    <p className='text-sm font-light text-center mb-5'>
                        {model.title}
                    </p>

                    <div className='flex-center'>
                        <ul className='color-container'>
                            {models.map((item,i)=>(
                                <li 
                                key={i} 
                                className='w-6 h-6 rounded-full mx-2 cursor-pointer' 
                                style={{backgroundColor:item.color[0]}}
                                onClick={()=>setModel(item)}
                                 />
                            ))}
                        </ul>

                        <button className='size-btn-container'>
                            {sizes.map(({label,value})=>(
                                <span 
                                key={label} 
                                className='size-btn'
                                style={{
                                    backgroundColor: size === value ?'white':'transparent',
                                    color:size === value ? 'black': "white"
                                }}
                                onClick={()=>setSize(value)}
                                >
                                   {label}
                                </span>
                            ))}
                        </button>
                    </div>

                </div>

            </div>

          
        </div>

      
    </section>
  )
}

export default Model

