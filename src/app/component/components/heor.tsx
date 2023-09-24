"use client"
import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Image from 'next/image';




const Hero = () => {

    var settings = {
        dots: true,
        arrows:false,
        infinite: false,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        initialSlide: 0,
        responsive: [
          {
            breakpoint: 1024,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
              infinite: true,
              dots: true
            }
          },
          {
            breakpoint: 600,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
              initialSlide: 2
            }
          },
          {
            breakpoint: 480,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1
            }
          }
        ]
      };
    return (
        <div >

            <div>
                <Slider className='pb-8'  {...settings}>
{/* 
                    <Image src={require("../../../../public/hero2.jpg")} alt='hero' height={1000} width={1000} /> */}
                    <div className="hero max-h-screen  h-[30%]  w-[100%]  custom-img " >
  <div className="hero-overlay  bg-opacity-60"></div>
  <div className="hero-content  text-neutral-content">
    <div className=" mt-[30%]" >
      <h1 className="mb-5 text-5xl font-bold">Hello there</h1>
      <p className="mb-5">Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem quasi. In deleniti eaque aut repudiandae et a id nisi.</p>
      <button className="btn btn-primary">Get Started</button>
    </div>
  </div>
</div>
    <div className="hero max-h-screen  h-[30%]  w-[100%]  custom-img1" >
    <div className="hero-overlay bg-opacity-60"></div>
    <div className="hero-content  text-neutral-content">
        <div className=" mt-[30%]">
        <h1 className="mb-5 text-5xl font-bold">Hello there</h1>
        <p className="mb-5">Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem quasi. In deleniti eaque aut repudiandae et a id nisi.</p>
        <button className="btn btn-primary">Get Started</button>
        </div>
    </div>
    </div>
                    <div className="hero max-h-screen  h-[30%]  w-[100%]  custom-img" >
  <div className="hero-overlay  bg-opacity-60"></div>
  <div className="hero-content  text-neutral-content">
    <div className=" mt-[30%]">
      <h1 className="mb-5 text-5xl font-bold">Hello there</h1>
      <p className="mb-5">Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem quasi. In deleniti eaque aut repudiandae et a id nisi.</p>
      <button className="btn btn-primary">Get Started</button>
    </div>
  </div>
</div>
    <div className="hero max-h-screen  h-[30%]  w-[100%]  custom-img1" >
    <div className="hero-overlay bg-opacity-60"></div>
    <div className="hero-content  text-neutral-content">
        <div className=" mt-[30%]">
        <h1 className="mb-5 text-5xl font-bold">Hello there</h1>
        <p className="mb-5">Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem quasi. In deleniti eaque aut repudiandae et a id nisi.</p>
        <button className="btn btn-primary">Get Started</button>
        </div>
    </div>
    </div>

                </Slider>
            </div>


        </div>
    )
}
export default Hero