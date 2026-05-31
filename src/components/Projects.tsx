import Title from "./Title"
import { FaGithub } from "react-icons/fa"
import { Link } from "react-router-dom"
import img1 from '../assets/projects/image/page1.png'

const projects = [
    {
        id: 1,
        title: 'Mon Portfolio',
        description: 'Portfolio personnel développé avec React et Tailwind CSS. Présente mes compétences, formations et projets.',
        technologies: ['React', 'TypeScript', 'Tailwind CSS'],
        demoLink: '#',
        repoLink: 'https://github.com/rymabelkhiri2001-ctrl/portfolio',
        image: img1,
        detailLink: '/projet/portfolio',
    },
]

const Projects = () => {
  return (
    <div className="mt-10" id="Projects">
        <Title title="Mes Projets"/>
        <div className="grid md:grid-cols-3 gap-4">
            {projects.map((project) => (
                <div key={project.id} className="bg-base-300 p-5 h-fit rounded-xl shadow-lg">
                    <img
                        src={project.image}
                        alt={project.title}
                        className="w-full rounded-xl h-56 object-cover"
                    />
                    <div>
                        <h1 className="my-2 font-bold">{project.title}</h1>
                        <p className="text-sm">{project.description}</p>
                    </div>
                    <div className="flex flex-wrap gap-2 my-3">
                        {project.technologies.map((tech) => (
                            <span key={tech} className="badge badge-primary">{tech}</span>
                        ))}
                    </div>
                    <div className="flex gap-2">
                        <a className="btn btn-neutral w-1/3" href={project.repoLink} target="_blank">
                            <FaGithub className="w-4"/>
                        </a>
                        <Link className="btn btn-primary" to={project.detailLink}>
                            Voir plus
                        </Link>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Projects