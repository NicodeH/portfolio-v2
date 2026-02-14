import { Cake, Dumbbell, Gamepad2, GraduationCap, Laptop, MapPin, Piano, UserRound, UserRoundSearch } from "lucide-react";


function AboutMeSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 p-16 md:p-32 bg-white text-gray-900 text-center text-sm md:text-base">

      {/* 1st Column */}
      <div className="flex flex-col items-center gap-8">

        {/* 1. General Information */}
        <div className="flex flex-col items-center gap-4">
          <UserRound className="w-12 h-12 md:w-16 md:h-16  text-blue-600"/>
          <h1 className="text-4xl md:text-5xl font-bold text-blue-600">À propos de moi</h1>
        </div>

        <p className="text-justify text-gray-700">
          Étudiant en dernière année de BUT Informatique à l&apos;IUT de Blagnac,
          j&apos;ai découvert le monde du développement informatique à partir du lycée,
          un domaine qui m&apos;a toujours attiré par son aspect créatif.
          J&apos;aime découvrir et utiliser de nouvelles technologies pour développer des projets stimulants.
        </p>

        <div className="flex flex-col md:flex-row gap-8 "> 
          <p className="flex flex-col items-center">
            <Cake className="w-6 h-6 md:w-8 md:h-8"/> 
            21 ans
          </p>
          <p className="flex flex-col items-center">
            <MapPin className="w-6 h-6 md:w-8 md:h-8"/> 
            Toulouse, Bordeaux, Pau
          </p>
          <p className="flex flex-col items-center">
            <UserRoundSearch className="w-6 h-6 md:w-8 md:h-8"/>
            Étudiant à la recherche d&apos;un stage en informatique
          </p>
        </div>

        {/* 2. External Information */}
        <h1 className="text-4xl md:text-5xl font-bold text-blue-600">Activités</h1>

        <div className="flex flex-col md:flex-row gap-8">
          <p className="flex flex-col items-center">
            <Dumbbell className="w-6 h-6 md:w-8 md:h-8"/> Musculation
          </p>
          <p className="flex flex-col items-center">
            <Laptop className="w-6 h-6 md:w-8 md:h-8"/> Programmation
          </p>
          <p className="flex flex-col items-center">
            <Gamepad2 className="w-6 h-6 md:w-8 md:h-8"/> Jeux
          </p>
          <p className="flex flex-col items-center">
            <Piano className="w-6 h-6 md:w-8 md:h-8"/> Piano
          </p>
        </div>

      </div>

      {/* 2nd column */}
      <div className="flex flex-col items-center gap-8">
        <div className="flex flex-col items-center gap-4">
          <GraduationCap className="w-12 h-12 md:w-16 md:h-16 text-blue-600"/>
          <h1 className="text-4xl md:text-5xl font-bold text-blue-600">Formations</h1>
        </div>

        {/* 1. Schooling Timeline */}
        <ul className="timeline timeline-snap-icon max-md:timeline-compact timeline-vertical">
              <li>
                <div className="timeline-middle">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
                    <path fillRule="nonzero" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="nonzero"/>
                  </svg>
                </div>

                <div className="timeline-start mb-10 md:text-end">
                  <div className="text-xl md:text-2xl">
                    <time className="font-mono italic">2021 - 2023</time>
                    <div className="font-black">Bac STI2D</div>
                  </div>
                  <div className="text-gray-700">
                    <p>Lycée Pradeau-La-Sède, Tarbes</p>
                    <p>Option SIN</p>
                    <p>Mention bien</p>
                  </div>
                </div>
                <hr/>
              </li>

              <li>
                <hr/>
                <div className="timeline-middle">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
                    <path fillRule="nonzero" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="nonzero"/>
                  </svg>
                </div>

                <div className="timeline-end md:mb-10">
                  <div className="text-xl md:text-2xl">
                    <time className="font-mono italic">2023 - en cours</time>
                    <div className="font-black">BUT Informatique - BAC +3</div>
                  </div>
                  <div className="text-gray-700">
                    <p>IUT Blagnac</p>
                    <p>Parcours développement d&apos;applications</p>
                  </div>
                </div>
                <hr/>
              </li>

            </ul>
      </div>
    </div>
      
  );
}

export default AboutMeSection;
