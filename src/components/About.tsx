import Title from "./Title"
import img from "../assets/photo.jpeg"
import { CalendarSync, LetterText, Paintbrush, Section } from "lucide-react";

const aboutSections = [
    {
        id: 1,
        title: "Développeuse Frontend",
        description: "Je crée des interfaces web modernes et responsive avec HTML, CSS, JavaScript et React.",
        icon: <LetterText className="text-primary scale-150" />,
    },
    {
        id: 2,
        title: "Développeur Backend",
        description: "Je maîtrise les bases du développement backend pour créer des APIs robustes.",
        icon: <CalendarSync className="text-primary scale-150" />,
    },
    {
        id: 3,
        title: "Passionnée par l'UI/UX & Gestion de projet",
        description: "Je crée des interfaces attrayantes et fonctionnelles. Je maîtrise les méthodes Agile/Scrum et les outils comme les diagrammes de Gantt.",
        icon: <Paintbrush className="text-primary scale-150" />,
    },
];


 const About = () => {
  return (
    <div className="bg-base-300 p-10 mb-10 md :mb-32" id="About">
        <Title title="à propos"/>
        <div className="md:h-screen flex justify-center items-center ">
            <div className="hidden md:block" > 
                <img src={img} alt="" className="w-96 object-cover rounded-xl "/>
                </div>


            <div className="md:ml-4 space-y-4">
                     {aboutSections.map((Section)=> (
                        <div key={Section.id} className="felx flex-col md:flex-row items-center bg-base-100 p-5 rounded-xl md:w-96 shadow ">

                            <div className="mb-2 md:mb-0">
                                {Section.icon}
                            </div>
                            <div className="md:ml-4 text-center md: text-left">
                                <h2 className="text-xl font-bold mb-1"> 
                                    {Section.title}
                                </h2>
                                <p className="text-sm">
                                    {Section.description}
                                </p>
                            </div>
                        </div>
                    
                     ))
                         
                     }
            </div>

        </div>

    </div>
  )
}

export default About