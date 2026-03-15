import { useGSAP } from "@gsap/react"
import { useMediaQuery } from "react-responsive"
import gsap from "gsap"


const Showcase = () => {
    const isTablet = useMediaQuery({ query: '(max-width: 1024px)' });
    //const isMobile = useMediaQuery({ query: '(max-width: 640px)' });
    

    useGSAP(() => {
        if(!isTablet) {
            const timeline = gsap.timeline({
                scrollTrigger: {
                    trigger: '#showcase', // hdi khas tchaaaaaaaaaaaaaaaaaaaaaaf
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true,
                    pin: true,
                }
            });
            timeline
                .to('.mask img', {
                transform: 'scale(1.1)',
            }).to('.content', { opacity: 1, y: 0, ease: "power1.in" });
            
        }
    }, [isTablet])

    return (
        <section id="showcase">
            <div className="media">
                <video src="/videos/game.mp4" loop muted autoPlay playsInline />
                <div className="mask">
                    <img src="/mask-logo.svg" alt="" />
                </div>
            </div>
            <div className="content">
                <div className="wrapper">
                    <div className="lg:max-w-md">
                        <h2>Rocket Chip</h2>

                        <div className="space-y-5 mt-7 pe-10">
                            <p>
                                Introduction {" "}
                                <span className="text-white">
                                    M4, the next generation of Apple silicon
                                </span>
                                . M4 power 
                            </p>
                            <p>
                                The M4 chip is designed to deliver exceptional performance and efficiency, making it ideal for a wide range of applications, from everyday tasks to demanding professional workloads. With its advanced architecture and cutting-edge technology, the M4 chip is set to revolutionize the way we experience computing.
                            </p>
                            <p>
                                A brand-new architecture, the M4 chip is built on a 3nm process, which
                            </p>
                            <p className="text-primary">Learn mmore about Apple</p>
                        </div>
                    </div>

                    <div className="max-w-3xs space-y-14">
                        <div className="space-y-2">
                            <p>up to</p>
                            <p>4* faster</p>
                            <p>Pro rendering performance than M2</p>
                        </div>
                        <div className="space-y-2">
                            <p>up to</p>
                            <p>1.5* faster</p>
                            <p>CPU performance than M2</p>
                        </div>
                    </div>
                </div>
            </div>

        </section>
)
}

export default Showcase