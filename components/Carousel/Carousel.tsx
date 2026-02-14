
"use client";

import { Github } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface ProjectData {
    title: string;
    desc: string;
    link: string;
    tech: string[];
    images: string[];
}

function Carousel({ project }: { project: ProjectData }) {
    const [currentIndex, setcurrentIndex] = useState(0);
    const prev = () => 
        setcurrentIndex((currentIndex-1>=0) ? currentIndex-1 : project.images.length-1);

    const next = () => 
        setcurrentIndex((currentIndex+1<=project.images.length-1) ? currentIndex+1 : 0);

    return (
        <div className="text-sm md:text-base">
            <div className="card bg-base-100 w-90 h-125 md:w-150 md:h-125 shadow-sm">
                <figure className="relative">
                    {project.images.length>0
                        ? <Image
                            src={project.images[currentIndex]}
                            alt="Image de projet" 
                            className="object-cover w-full h-full"
                            width={1200}
                            height={600}
                        />

                        : <Image
                            src="/assets/projects-img/placeholder.webp"
                            alt="Image de projet" 
                            className="object-cover w-full h-full"
                            width={1200}
                            height={600}
                        />
                    }
                    
                    <button className="btn btn-neutral btn-outline btn-circle absolute left-2 top-1/2 transform -translate-y-1/2" onClick={prev}> 
                        &lt;
                    </button>
                    <button className="btn btn-neutral btn-outline btn-circle absolute right-2 top-1/2 transform -translate-y-1/2" onClick={next}> 
                        &gt;
                    </button>
                </figure>
                <div className="card-body">
                    <h2 className="card-title text-xl md:text-2xl">
                        {project.title}
                    </h2>
                    <div className="flex flex-row flex-wrap gap-2">
                        {project.tech.map((item) => (
                            <div key={item} className="badge badge-secondary font-semibold">{item}</div>
                        ))}
                    </div>

                    <p>{project.desc}</p>
                    
                    <div className="card-actions justify-end">
                        <a href={project.link} target="blank"> 
                            <Github/> 
                        </a> 
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Carousel;