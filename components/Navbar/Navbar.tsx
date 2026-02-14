import Image from "next/image";
import nextJs from "@/assets/nextjs.svg";
import Link from "next/link";

const navList = [
  { name: 'Accueil', href:'/' },
  { name: 'Présentation', href:'/pages/about' },
  { name: 'Compétences', href:'/pages/scholar-skills' },
  { name: 'Projets', href:'/pages/projects' },
  { name: 'Contact', href:'/pages/contact' },
];

function Navbar() {
  return (
    <header className="sticky top-0 left-0 right-0 z-50">
      <div className="navbar bg-base-300 text-neutral-content font-semibold">

        {/* Mobile */}
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none"
                  viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round"
                      strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16"/>
              </svg>
            </div>

            <ul tabIndex={-1}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
              {navList.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="hover:text-gray-400 text-sm">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <Link href="/" className="btn btn-ghost hover:text-gray-400 uppercase text-sm md:text-base">
            Portfolio
          </Link>
        </div>

        {/* Desktop */}
        <div className="navbar-center hidden lg:flex rounded-lg">
          <ul className="menu menu-horizontal px-1">
            {navList.map((item) => (
              <li key={item.name}>
                <Link href={item.href} className="hover:text-gray-400 text-sm">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        
        {/* Connection Button */}
        <div className="navbar-end">
          {/* Connection button to the backend - WIP */}
          <a className="hidden btn hover:text-gray-400 text-sm md:text-base">Se connecter</a>

          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar ml-4">
            <div className="w-10 rounded-full">
              <Image
                src={nextJs}
                alt="Logo"
                className="hover:bg-gray-400 bg-gray-100 rounded-full p-0.5 mr-4"
                width={40}
                height={40}
              />
            </div>
          </div>
        </div>

      </div>
    </header>
  );
}

export default Navbar;
