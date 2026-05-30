import { Mail } from "lucide-react"
import img from '../assets/ryma.jpeg'

const Home = () => {
  return (
    <>
      <div className="flex flex-col-reverse md:flex-row justify-center items-center" id="Home">
        <div className="flex flex-col">
          <h1 className="text-5xl md:text-6xl font-bold text-center md:text-left mt-4 md:mt-0">
            Bonjour, <br /> je suis <span className="text-primary">Rymadev</span>
          </h1>
          <p className="my-4 text_md text-center md:text-left">
              Étudiante en Bac+4 Architecture Web à l'Institut F2I de Vincennes,<br />
              je recherche une alternance pour mettre en pratique<br />
              mes compétences et continuer à progresser.
          </p>
          <a href="mailto:rymabelkhiri2001@gmail.com" className="btn btn-primary md:w-fit">
             <Mail className=" w-5 h-5 " />
             Contactez-moi
          </a>
        </div>
        <div className="md= ml-60">
            <img src={img} alt="" className="w-96 h-96 object-cover border-8 border-primary shadow_xl
            "     
            style={{
              borderRadius :"30% 70%  70% 30% / 6% 62% 38% "
            }}
            /> 
        </div>
      </div>
    </>
  )
}

export default Home