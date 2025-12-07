import Project from "../components/Project";
import { myProjects } from "../constants";

const Projects = () => {
  return (
    <section className="relative c-space section-spacing">
      <h2 className="text-heading relative z-10">My Selected Projects</h2>
      <div className="bg-gradient-to-r from-transparent via-neutral-700 to-transparent mt-12 h-[1px] w-full relative z-10" />
      
      <div className="relative z-10">
        {myProjects.map((project) => (
          <Project key={project.id} {...project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;