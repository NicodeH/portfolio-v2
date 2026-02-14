const skills = [
  {title: "Réaliser", subtitle:"Développement & Conception", desc:"Développement et conception de solutions techniques complètes en fonction des besoins clients.", color:"bg-yellow-600"},
  {title: "Optimiser", subtitle:"Performant & Efficace", desc:"Proposer des logiciels informatiques optimisés.", color:"bg-green-600"},
  {title: "Administrer", subtitle:"Infrastructure & Systèmes", desc:"Gestion, maintenance et optimisation des systèmes et réseaux.", color:"bg-red-600"},
  {title: "Gérer", subtitle:"Données & Gestion", desc:"Exploiter et administrer les données d&apos;une base de données.", color:"bg-purple-600"},
  {title: "Conduire", subtitle:"Organisation & Coordination", desc:"Diriger un projet informatique avec les méthodes agiles.", color:"bg-orange-600"},
  {title: "Collaborer", subtitle:"Communication & Travail d'équipe", desc:"Travailler activement dans une équipe informatique.", color:"bg-gray-600"},
]

function ScholarSkillSection() {
    return (
        <div className="flex flex-col items-center p-16 md:p-32">
            <h1 className="text-4xl md:text-5xl font-bold">Compétences</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 place-items-center p-8 gap-8 md:gap-16">

                {skills.map((item)=> (
                    <div key={item.title}>
                        <div className={`card ${item.color} h-52 w-64 md:w-lg shadow-sm`}>
                            <div className="card-body">
                                <h1 className="card-title text-xl md:text-2xl font-bold">{item.title}</h1>
                                <h2 className="text-lg md:text-xl font-medium italic">{item.subtitle}</h2>
                                <p className="text-sm md:text-base font-extralight">{item.desc}</p>
                            </div> 
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ScholarSkillSection;