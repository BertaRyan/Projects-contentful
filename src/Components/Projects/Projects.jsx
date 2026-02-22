import { useFetchProject } from '../../fetchProjects'


const Projects = () => {
  const [loading, projects] = useFetchProject()


  if(loading){
    return <div className="loading"></div>
  }

  return (
    <div className="projects">
      <div className="projects-center">
        {projects?.map((project)=> {
          
          return <a key={project.id} href={project.url}target="_blank"><div className="project" style={{cursor:"pointer"}}>
            <img className='img' src={project.photoImg} alt={project.title} />
            <h5>{project.title}</h5>
          </div></a>
        })}
      </div>
    </div>
  )
}

export default Projects