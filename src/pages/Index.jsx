import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Industries from '../components/Industries';
import Videos from '../components/Videos';
import HowWeWork from '../components/HowWeWork';
import Products from '../components/Products';
import Footer from '../components/Footer';
import {useEffect} from "react";
import {Helmet} from "react-helmet-async";

const Index = () => {
    useEffect(() => {
        // Scroll to the hash after a short delay (wait for DOM to load)
        if (location.hash) {
            setTimeout(() => {
                const el = document.querySelector(location.hash);
                if (el) {
                    el.scrollIntoView({behavior: 'smooth'});
                }
            }, 100); // Delay to ensure component renders
        }
    }, [location]);
    return (
        <div className="min-h-screen bg-background">
            <Helmet>
                <title>Vivian Conveyors</title>
                <meta name="description" content="A conveyors system is employed in many industries as a typical piece of mechanical handling equipment to operate goods, products, raw goods." />
                <meta name="keywords" content="Conveyors" />
                <meta property="og:title" content="Vivian Conveyors" />
                <meta property="og:description" content="A conveyors system is employed in many industries as a typical piece of mechanical handling equipment to operate goods, products, raw goods." />
                <meta property="og:type" content="website" />
                <meta name="twitter:card" content="summary_large_image" />
                <link rel="canonical" href="https://vivianconveyors.in/" />
            </Helmet>
            <Navbar/>
            <Hero/>
            <Products/>
            <Industries/>
            {/*<Videos/>*/}
            <HowWeWork/>
            <Footer/>
        </div>
    );
};

export default Index;
