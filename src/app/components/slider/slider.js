'use client'

import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";

export default function SimpleSlider() {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  return (
    <Slider {...settings}>
      <div>
      <Image src="/kemnen1.png" alt="Product 1" width={600} height={300} />
      </div>
      <div>
      <Image src="/kemnen2.png" alt="Product 1" width={600} height={300} />
      </div>
      <div>
      <Image src="/kemnen3.png" alt="Product 1" width={600} height={300} />
      </div>
      <div>
      <Image src="/kemnen4.png" alt="Product 1" width={600} height={300} />
      </div>
      <div>
      <Image src="/kemnen5.png" alt="Product 1" width={600} height={300} />

      </div>
      <div>
      <Image src="/kemnen6.png" alt="Product 1" width={600} height={300} />
      </div>
    </Slider>
  );
}
