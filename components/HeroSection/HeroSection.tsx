import Image from "next/image";
import photoLinkedin from "@/assets/photo_linkedin.webp";
import { Github, Linkedin } from "lucide-react";

function HeroSection() {
    return (
        <div className="hero min-h-screen">
            <div 
                className="hero-content flex-col lg:flex-row-reverse container mx-auto px-4 py-4
                text-center md:text-left"
            >
                <Image
                    src={photoLinkedin}
                    alt="Logo"
                    className="max-w-sm rounded-2xl hover:shadow-xl hover:scale-110 transition duration-300 ease-in-out"
                    width={300}  
                    height={500}
                />  
                <div className="mx-10">
                    <h1 className="text-4xl md:text-5xl font-semibold">
                        Bonjour, Je suis 
                        <br/>
                        <span className="uppercase font-bold">
                                <span className="text-blue-500">Nicolas</span> HO
                        </span>
                    </h1>
                    <p className="py-6 text-xl md:text-2xl font-light text-justify">
                        Étudiant en dernière année de BUT Informatique 
                        <br/>spécialité<span className="text-blue-500"> Développement d&apos;applications</span>
                    </p> 

                    <div className="flex flex-row gap-4">
                        <button className="btn btn-outline btn-info text-sm md:text-base">
                            <a href="/CVs/cv-version-fr.pdf" download="cv-version-fr">
                                Télécharger mon CV
                            </a>
                        </button>
                        <button className="btn btn-outline btn-circle"> 
                            <a href="https://github.com/NicodeH/" target="blank"> 
                                <Github/> 
                            </a> 
                        </button>
                        <button className="btn btn-outline btn-circle"> 
                            <a href="https://www.linkedin.com/in/nicodeh/" target="blank"> 
                                <Linkedin/> 
                            </a> 
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HeroSection;