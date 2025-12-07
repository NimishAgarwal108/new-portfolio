import React, { useState } from "react";
import ProjectDetails from "./ProjectDetails";

const Project = ({ title, description, subDescription, href, image, logo, tags, setPreview }) => {
  const [isHidden, setIsHidden] = useState(false);
  
  return (
    <>
      <div className="py-10">
        {/* Project Card with Black Background */}
        <div className="bg-black/80 backdrop-blur-sm rounded-xl p-6 border border-neutral-700 hover:border-neutral-500 transition-all duration-300">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Project Image */}
            <div className="w-full lg:w-1/3">
              <div className="relative w-full h-48 lg:h-full min-h-[200px] rounded-lg overflow-hidden group">
                <img 
                  src={image} 
                  alt={title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                {/* Logo overlay */}
                <div className="absolute bottom-3 left-3">
                  <img 
                    src={logo} 
                    alt={`${title} logo`}
                    className="w-12 h-12 rounded-lg object-cover border-2 border-white shadow-lg"
                  />
                </div>
              </div>
            </div>

            {/* Project Info */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl lg:text-3xl font-semibold text-white mb-2">{title}</h3>
                    <p className="text-neutral-300 text-sm lg:text-base">{description}</p>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {tags.map((tag) => (
                    <span 
                      key={tag.id} 
                      className="px-3 py-1 bg-neutral-800 text-sand rounded-full text-xs lg:text-sm border border-neutral-700"
                    >
                      {tag.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap gap-3 mt-4">
                <a 
                  href={href} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-2 px-5 py-2 bg-white text-black rounded-lg font-medium hover:bg-neutral-200 transition-colors duration-300"
                >
                  View Live
                  <img src="assets/arrow-right.svg" className="w-4 h-4" alt="arrow" />
                </a>
                <button
                  onClick={() => setIsHidden(true)}
                  className="px-5 py-2 bg-neutral-800 text-white rounded-lg font-medium hover:bg-neutral-700 border border-neutral-700 transition-colors duration-300"
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-transparent via-neutral-700 to-transparent h-[1px] w-full" />
      
      {isHidden && (
        <ProjectDetails 
          title={title} 
          description={description} 
          subDescription={subDescription} 
          image={image} 
          logo={logo}
          tags={tags} 
          href={href} 
          closeModal={() => setIsHidden(false)} 
        />
      )}
    </>
  );
};

export default Project;