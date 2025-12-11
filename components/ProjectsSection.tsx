import React from 'react'
import Link from "next/link"
import SlideUp from './SlideUp'
import { BsGithub, BsArrowUpRightSquare } from "react-icons/bs"

const projects = [
    {
        name: "Finance Connect",
        year: "2025",
        description: "Built a platform to help my friends recruit for investment banking - find bankers (15,000+), draft emails with Mock AI interviews etc",
        icon: "</>" , // Code icon representation
        technologies: ["Python", "React", "Firebase", "TypeScript", "GCP", "Figma", "OpenAI", "Server", "Beautiful Soup"],
        github: "https://github.com/rahmamahdi02/random-quote-machine/blob/main/README.md",
        link: "https://hilarious-phoenix-c4b24e.netlify.app/",
    },
    {
        name: "Agentic Investment Analyst",
        year: "2024",
        description: "Agentic investment analysis tool to provide data-driven investment insights and auto-generate investment memos (got tired of writing investment memos)",
        icon: "📊", // Chart icon representation
        technologies: ["Python", "Streamlit", "OpenAI", "Serper"],
        github: "https://github.com/Roshanell/question-craft",
        link: "https://example.com",
    },
    {
        name: "Document Parsing for RAG",
        year: "2024", 
        description: "Splits documents into chunks and converts them to vector embeddings for faster, more accurate RAG processing",
        icon: "🗃️", // Database icon representation
        technologies: ["Python", "Endex", "Langchain", "Pinecone"],
        github: "https://github.com/example/document-parsing",
        link: null,
    }
]

const ProjectsSection = () => {
    return (
        <section id="projects" className="py-20">
            <div className="max-w-6xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
                    <p className="text-gray-600 text-lg">Exploring the intersection of AI, finance, and emerging technology</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, idx) => (
                        <SlideUp key={idx} offset="-100px 0px -100px 0px">
                            <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="text-2xl">{project.icon}</div>
                                    <span className="text-sm text-gray-500 font-medium">{project.year}</span>
                                </div>
                                
                                <h3 className="text-xl font-bold mb-3">{project.name}</h3>
                                
                                <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow">
                                    {project.description}
                                </p>
                                
                                <div className="mb-4">
                                    <div className="flex flex-wrap gap-2">
                                        {project.technologies.map((tech, techIdx) => (
                                            <span 
                                                key={techIdx}
                                                className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md font-medium"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                
                                <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-100">
                                    <Link
                                        href={project.github}
                                        target="_blank"
                                        className="text-gray-600 hover:text-gray-900 transition-colors"
                                    >
                                        <BsGithub size={20} />
                                    </Link>
                                    
                                    {project.link && (
                                        <Link
                                            href={project.link}
                                            target="_blank"
                                            className="inline-flex items-center px-4 py-2 bg-gray-900 text-white text-sm rounded-md hover:bg-gray-800 transition-colors"
                                        >
                                            View Project
                                            <BsArrowUpRightSquare size={14} className="ml-2" />
                                        </Link>
                                    )}
                                    
                                    {!project.link && (
                                        <div className="inline-flex items-center px-4 py-2 bg-gray-200 text-gray-500 text-sm rounded-md cursor-not-allowed">
                                            View Project
                                            <BsArrowUpRightSquare size={14} className="ml-2" />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </SlideUp>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default ProjectsSection