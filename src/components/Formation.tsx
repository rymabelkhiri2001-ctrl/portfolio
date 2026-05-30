import Title from "./Title"

const formations = [
    {
        id: 1,
        title: "Mastère Architecte Web",
        school: "École DSP de Vincennes",
        period: "2025 - 2027",
        description: "Architecture web, Full Stack, DevOps, Data et Cloud, SQL, Gestion de Projet et Méthodologies Agile/Scrum.",
        image: "https://img.icons8.com/color/96/school.png",
    },
    {
        id: 2,
        title: "Bachelor en Science Informatique",
        school: "Université de Namur, Belgique",
        period: "2022 - 2025",
        description: "Algorithmique avancée, structures de données, logique et programmation Python.",
        image: "https://img.icons8.com/color/96/university.png",
    },
    {
        id: 3,
        title: "Licence en Informatique",
        school: "Université de Béjaïa",
        period: "2019 - 2022",
        description: "Fondamentaux du développement web, réseaux et modélisation (Merise, UML).",
        image: "https://img.icons8.com/color/96/diploma.png",
    },
];

const Formation = () => {
  return (
    <div className="mt-10" id="Formation">
        <Title title="Formations"/>
        <div className="flex flex-col space-y-4">
            {formations.map((formation) => (
                <div key={formation.id} className="flex flex-col bg-base-200 p-5 rounded-xl shadow-lg">
                    <div className="flex items-center">
                        <img src={formation.image} alt={formation.title} className="h-10 w-10 object-cover"/>
                        <div className="ml-4">
                            <h1 className="text-xl text-primary">{formation.title}</h1>
                            <span className="text-sm">{formation.school}</span>
                            <span className="ml-4 text-sm">{formation.period}</span>
                        </div>
                    </div>
                    <p className="mt-2 text-sm ml-14">{formation.description}</p>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Formation