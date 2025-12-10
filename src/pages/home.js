import React from "react";
import kindelmedia from '../assets/kindelmedia.jpg';
import modelingold from '../assets/modelingold.jpg';
import  pineappl from '../assets/pineappl.jpg';
import Shopspherelogo from '../assets/Shopspherelogo.png';
import confidentyoungwoman from '../assets/confidentyoungwoman.jpg';
import Carousel from "../components/carousel";
import HomeCarousel from "../components/HomeCarousel";

const Home = () => {
    let images = [Shopspherelogo, kindelmedia, modelingold, pineappl, confidentyoungwoman];
    return (
            // <Carousel images={images}/>
            <HomeCarousel images={images}/>
    )
}

export default Home;