import { useEffect, useRef } from 'react';


const Hero = () => {
    const videoRef = useRef();

    useEffect(() => {
        console.log("Hero mounted, video element:", videoRef.current);
        if (videoRef.current) {
            videoRef.current.playbackRate = 1;
            videoRef.current.addEventListener('loadeddata', () => {
                console.log("Video loaded successfully");
            });
            videoRef.current.addEventListener('error', (e) => {
                console.error("Video error:", e);
            });
        }
    }, []);

    return (
        <section id="hero">
            <div>
                <h1>MacBook Pro</h1>
                <img src="/title.png" alt="MacBook Title" />
            </div>
            <video 
                ref={videoRef} 
                src="/videos/hero.mp4" 
                loop
                autoPlay 
                muted 
                playsInline
                onError={(e) => console.error("Video failed to load", e)}
            />

            <button>Buy</button>

            <p>From $1599 or $133/mo for 12 months</p>
        </section>
    )
}

export default Hero