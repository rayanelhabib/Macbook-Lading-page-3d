import { useEffect, useRef } from "react"
const Hero = () => {
    const videoRef = useRef();
    useEffect(() => {
        if (videoRef.current) videoRef.current.playbackRate = 2;
        
    }) 




    return (
        <section id="hero">
            <div>
                <h1>Macbook Pro</h1>
                <img src="/title.png" alt="Macbook Pro" />
            </div>

            <video ref={videoRef} src="/videos/hero.mp4" autoPlay muted playsInline ></video>

            <button>Buy</button>
            <p>From $1,999 or $166.58/mo. for 12 mo.*</p>
        </section>
    )
}

export default Hero