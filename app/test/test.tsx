import Image from "next/image";
import { FaCalendarAlt, FaArrowDown } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative flex  items-center justify-center px-6">
      <div className="max-w-4xl text-center">
        <div className="mb-6 inline-flex w-90 h-15  items-center gap-2 bg-white rounded-full px-5 py-2 text-sm 
                         backdrop:blur shadow-[0_0_20px_rgba(0,200,0,0.5)] sm:text-xs sm:w-100 md:text-lg md:w-110 lg:text-xl lg:w-120">
         <div className="relative w-8 h-7 left-2">
              <Image 
                 src="/Logo_bulle.png"
                 alt="logo"
                 fill
                 className="object-contian rounded-full" 
              /> 
         </div>
         <span className="font-bold text-black ml-0"> 
            CRÉER UN SITE WEB VRAIMENT UNIQUE
         </span>
          
        </div>

      <h1 className="mb-6 font-bold leading-tight sm:text-xl md:text-3xl lg:text-4xl text-white"> Votre <span className="text-green-300">site</span> doit{" "} 
        <span className="text-green-300">donner envie</span> de {" "} <br/> 
        <span className="text-green-300">rester</span>, pas de{" "}
        <span className="line-through decoration-black text-green-300">revenir</span> 
        <span className="line-through decoration-black">en</span> {" "} <br/> 
        <span className="line-through decoration-black text-green-300">arrière</span>.
      </h1>

    

        <p className="mx-auto mb-10 text-xs max-w-2xl text-white/70">
          Design moderne, SEO solide, suivi complet :
          <br/>
          on construit un site qui retient vos visiteurs et vous apporte des résultats.
        </p>

     
      <div className="flex flex-wrap mr-40 items-center justify-center gap-4"> 
          <div className="relative top-9 left-32 w-25 h-17 hidden lg:block "> 
            <Image 
               src="/Un_Ptit_Click.png" 
                alt="Un p'tit click" 
                fill 
                 className="object-contain " /> 
          </div>
          <button className="flex items-center gap-2 rounded-xl px-6 py-3 font-semibold text-black transition-transform hover:scale-105 bg-linear-to-r from-green-300 to-green-600 ml-20 md:ml-40 lg:ml-10"> 
              <FaCalendarAlt className="h-5 w-5" /> Prendre RDV 
           </button>
           <button className="flex items-center gap-2 rounded-xl border border-green-300/40 px-6 py-3 text-green-300 transition hover:bg-green-500/10 ml-20 md:ml-40 lg:ml-0"> Découvrir nos projets
              <FaArrowDown className="h-5 w-5" /> 
             </button> 
         </div>
      </div>
    </section>
  );
}
