import Carousel from "../Carousel/Carousel";

const projects = [
    {
        title: "Site d'e-commerce : Style & Semelle",
        desc: "Un projet universitaire (4 étudiants) : un site d'e-commerce qui permet aux clients d'acheter, commander et noter les paires de chaussures disponibles. Une interface employé est aussi disponible pour gérer le catalogue du site web.",
        link: "https://github.com/IUT-Blagnac/sae-3-01-devapp-G1A-2",
        tech: ["HTML/CSS", "PHP", "MySQL", "phpMyAdmin"],
        images: ["/assets/projects-img/site-e-commerce/e-commerce_image1.webp", "/assets/projects-img/site-e-commerce/e-commerce_image2.webp", "/assets/projects-img/site-e-commerce/e-commerce_image3.webp", "/assets/projects-img/site-e-commerce/e-commerce_image4.webp", "/assets/projects-img/site-e-commerce/e-commerce_image5.webp", "/assets/projects-img/site-e-commerce/e-commerce_image6.webp", "/assets/projects-img/site-e-commerce/e-commerce_image7.webp"]
    },
    {
        title: "Portfolio V1",
        desc: "Première version de mon site personnel pour présenter et mettre à jour l'ensemble de mes compétences et mes projets.",
        link: "https://github.com/NicodeH/portfolio-mern",
        tech: ["React", "Tailwind CSS", "Express.js", "MongoDB", "JavaScript"],
        images: ["/assets/projects-img/portfolio-v1/portfolio_image1.webp", "/assets/projects-img/portfolio-v1/portfolio_image2.webp", "/assets/projects-img/portfolio-v1/portfolio_image3.webp", "/assets/projects-img/portfolio-v1/portfolio_image4.webp", "/assets/projects-img/portfolio-v1/portfolio_image5.webp"]
    },
    {
        title: "Portfolio V2",
        desc: "Dernière version de mon site personnel.",
        link: "",
        tech: ["Next.js", "Tailwind CSS", "DaisyUI", "PostgreSQL", "TypeScript"],
        images: []
    },
    {
        title: "Algorithme de régression - Prix des maisons à Toulouse (31100)",
        desc: "Algorithme de Machine Learning en Python pour prédire la valeur des maisons à Toulouse en fonction de sa surface et son nombre de chambres.",
        link: "https://github.com/NicodeH/projets-machine-learning",
        tech: ["Scikit-learn", "Python", "Pandas", "Matplotlib"],
        images: ["/assets/projects-img/algo-regression/regression_image1.webp"]
    }
]

function ProjectsSection() {
    return (
        <div className="flex flex-col items-center p-2 md:p-4">
            <h1 className="text-4xl md:text-5xl font-bold">Projets</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 place-items-center p-4 gap-8 md:p-8 md:gap-16">
                {projects.map((item)=>(
                   <Carousel key={item.title} project={item}/>
                ))}
            </div>
        </div>
    );
}

export default ProjectsSection;
