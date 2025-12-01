

import { footerLinks } from "../constants";

const Footer =  ()=> {

    return(
       <footer className="py-5 sm:px-10 px-5">

          <div className="screen-max-width">
            <div>
                 <p className=" font-semibold text-gray text-xs">
                    More Ways to Shop : {"  "}
                    <span className="underline text-blue">
                        Find an Apple Store {'  '}
                    </span>
                    or   {'  '}
                   <span className="underline text-blue">
                       Other retailer
                    </span>
                 </p>
                 <p className="font-semibold text-gray text-xs mt-1">
                    or Call 0771XXXXXXXXXX
                 </p>
            </div>

            <div className=" bg-neutral-700 my-5 h-[1px] w-full"></div>

            <div className="flex md:flex-row flex-col md:items-center justify-between">
                <p className="font-semibold text-gray text-sm" > Copyright @2025 Apple</p>

                <div className="flex">
                    {footerLinks.map((value,index)=>(
                        <p key={index} className="font-semibold text-gray text-sm">
                            {value} {'  '}
                           {index !== footerLinks.length - 1 && ( <span className="mx-2"> | </span>)}
                        </p>
                    ))}
                </div>
            </div>
          </div>
       </footer>
    )

}


export default Footer;