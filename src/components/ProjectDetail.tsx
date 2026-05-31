import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaGithub } from 'react-icons/fa'

import page1 from '../assets/projects/image/page1.png'
import page2 from '../assets/projects/image/page2.png'
import page3 from '../assets/projects/image/page3.png'
import page4 from '../assets/projects/image/page4.png'

const images = [page1, page2, page3, page4]

const ProjectDetail = () => {
  const [currentImage, setCurrentImage] = useState(0)

  return (
    <div className="p-5 md:px-[15%]">
      
      {/* Hero */}
      <div className="mt-10 mb-8">
        <h1 className="text-4xl font-bold mb-3">Mon Portfolio</h1>
        <p className="text-lg mb-4">Portfolio personnel développé avec React et Tailwind CSS.</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {['React', 'TypeScript', 'Tailwind CSS'].map((tech) => (
            <span key={tech} className="badge badge-primary">{tech}</span>
          ))}
        </div>
        <a href="https://github.com/rymabelkhiri2001-ctrl/portfolio" 
           target="_blank" 
           className="btn btn-primary mr-2">
          <FaGithub /> GitHub
        </a>
      </div>

      {/* Carousel */}
      <div className="mb-8">
        <img src={images[currentImage]} alt="screenshot" className="w-full rounded-xl shadow-lg"/>
        <div className="flex justify-center gap-2 mt-4">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`w-3 h-3 rounded-full ${currentImage === index ? 'bg-primary' : 'bg-base-300'}`}
            />
          ))}
        </div>
      </div>

      {/* Détails */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-base-200 p-5 rounded-xl">
          <h2 className="text-xl font-bold mb-3 text-primary">Caractéristiques</h2>
          <ul className="list-disc ml-5 space-y-2 text-sm">
            <li>Design responsive mobile et desktop</li>
            <li>Navigation fluide entre les sections</li>
            <li>Sections : Accueil, À propos, Expériences, Formations, Projets</li>
            <li>Déployé sur Netlify</li>
          </ul>
        </div>

        <div className="bg-base-200 p-5 rounded-xl">
          <h2 className="text-xl font-bold mb-3 text-primary">Challenges</h2>
          <ul className="list-disc ml-5 space-y-2 text-sm">
            <li>Premier projet React — apprendre les composants</li>
            <li>Comprendre Tailwind CSS</li>
            <li>Structurer le code proprement</li>
          </ul>
        </div>

        <div className="bg-base-200 p-5 rounded-xl">
          <h2 className="text-xl font-bold mb-3 text-primary">Ce que j'ai appris</h2>
          <ul className="list-disc ml-5 space-y-2 text-sm">
            <li>Créer et organiser des composants React</li>
            <li>Utiliser Tailwind CSS pour le style</li>
            <li>Déployer un projet sur Netlify</li>
            <li>Utiliser Git et GitHub</li>
          </ul>
        </div>

        <div className="bg-base-200 p-5 rounded-xl">
          <h2 className="text-xl font-bold mb-3 text-primary">Réalisations</h2>
          <ul className="list-disc ml-5 space-y-2 text-sm">
            <li>Portfolio complet et personnalisé</li>
            <li>Code propre et bien structuré</li>
            <li>Mise en ligne sur GitHub</li>
          </ul>
        </div>
      </div>

      {/* Retour */}
      <Link to="/" className="btn btn-ghost">
        ← Retour au portfolio
      </Link>

    </div>
  )
}

export default ProjectDetail