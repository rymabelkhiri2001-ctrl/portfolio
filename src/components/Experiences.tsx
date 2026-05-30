import Title from "./Title"

import imgCSS from "../assets/techno/css.png";
import imgJS from "../assets/techno/js.png";
import imgREACT from "../assets/techno/react.png";
import imgHTML from "../assets/techno/html.png";
import imgNEXT from "../assets/techno/next-js.webp";
import imgNODE from "../assets/techno/node-js.png";
import imgTYPE from "../assets/techno/typescript.svg";
import imgTAILWIND from "../assets/techno/tailwind.png";
import imgPRISMA from "../assets/techno/prisma.webp";

import google from "../assets/companies/google.png";
import meta from "../assets/companies/meta.webp";
import amazon from "../assets/companies/amazon.png";

const skills = [
    { id: 1, name: "HTML", image: imgHTML },
    { id: 2, name: "CSS", image: imgCSS },
    { id: 3, name: "JavaScript", image: imgJS },
    { id: 4, name: "React", image: imgREACT },
    { id: 5, name: "Node.js", image: imgNODE },
    { id: 6, name: "Tailwind CSS", image: imgTAILWIND },
    { id: 7, name: "TypeScript", image: imgTYPE },
    { id: 8, name: "Next.js", image: imgNEXT },
    { id: 9, name: "Prisma", image: imgPRISMA },
];

const experiences = [
    {
        id: 1,
        role: "Développeuse Data et Web",
        company: "Port de Bejaia",
        period: "mars 2022 - mai 2022",
        description: [
           " Automatisation de l'intégration des données techniques dans la BDD.",
            "Requêtage SQL complexe et collaboration avec les équipes logistiques.",
            
        ],
        image: "https://img.icons8.com/color/96/building.png",
    },
    {
        id: 2,
        role: "Développeuse Web",
        company: "Projet Académique — Gestion des salles de TP",
        period: "Mars 2022 - Août 2022",
        description: [
            "Application web avec HTML, CSS, JS, PHP, MySQL.",
            "Conception de maquettes sous Figma pour une expérience fluide.",
        ],
        image: "https://img.icons8.com/color/96/graduation-cap.png",
    },
    // {
    //     id: 3,
    //     role: "Frontend Developer",
    //     company: "Amazon",
    //     period: "Mai 2019 - Déc 2020",
    //     description: [
    //         "Développement d'une interface utilisateur pour Amazon Web Services.",
    //         "Implémentation des tests unitaires et E2E.",
    //     ],
    //     image: amazon,
    // },
];


const Experiences = () => {
  return (
    <div>
        <Title title="Experiences"/>

     <div className="flex flex-col-reverse md:flex-row  justify-center items-center" id="Experiences">

            <div className="flex flex-wrap gap-4  justify-center items-center md:w-1/3 ms:mt-0">
                {skills.map((skill) => (
                <div key={skill.id} className="flex justify-center items-center flex-col">
                  <div className="w-24 h-24 p-2 rounded-full border-2 border-primary">
                    <img src={skill.image} alt={skill.name} className="object-cover round-full h-full w-full" />
                  </div>
                  <span className="mt-2 text-sm" >{skill.name}</span>
                </div>
            ))}
            </div>

        


          <div className="md:mt-4 flex flex-col space-y-4">
            {experiences.map((experience)=>(
                <div 
                key={experience.id} className="flex flex-col bg-base-200 p-5 rounded-xl shadow-lg">
                    <div className="felx items-center">
                     <img src={experience.image}  alt={experience.company} className="object-cover h-10 w-10 "/>
                     <div className="ml-4">
                         <h1 className="text-xl text-primary">
                            {experience.role} , {experience.company}
                        </h1>    
                        <span className="t">{experience.period }</span>
                     </div>
                    </div>
                    <ul className="list-disc ml-16 mt-2">
                        {experience.description.map((desc,index)=>(
                           
                        <li key={index}>
                            { desc}
                        </li>
                        ))}
                    </ul>
                </div>

            ))}
          </div>
     </div>
    </div>
  )
}

export default Experiences