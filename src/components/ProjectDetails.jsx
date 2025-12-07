import { motion } from "motion/react";
import { useEffect } from "react";

const ProjectDetails = ({
  title,
  description,
  subDescription,
  image,
  logo,
  tags,
  href,
  closeModal,
}) => {
  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div 
      className="fixed inset-0 z-[9999] flex items-start justify-center w-full h-full overflow-y-auto bg-black/80 backdrop-blur-sm p-4"
      onClick={closeModal}
    >
      <motion.div
        className="relative max-w-4xl w-full border shadow-2xl rounded-2xl bg-gradient-to-l from-midnight to-navy border-white/10 my-8"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button - Fixed position, always visible */}
        <button
          onClick={closeModal}
          className="sticky top-4 left-full -mr-4 z-20 p-3 rounded-full bg-white text-black hover:bg-neutral-200 transition-all duration-300 shadow-2xl border-2 border-white flex items-center justify-center text-2xl font-bold w-12 h-12"
          aria-label="Close modal"
        >
          ×
        </button>

        {/* Project Image with Logo Overlay */}
        <div className="relative w-full -mt-16">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-48 sm:h-64 md:h-80 lg:h-96 object-cover rounded-t-2xl" 
          />
          {/* Logo Overlay */}
          {logo && (
            <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4">
              <img
                src={logo}
                alt={`${title} logo`}
                className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-lg sm:rounded-xl object-cover border-2 sm:border-4 border-white shadow-2xl"
              />
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 md:p-8">
          {/* Title and Description */}
          <h5 className="mb-3 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white">
            {title}
          </h5>
          <p className="mb-4 font-normal text-neutral-300 text-sm sm:text-base md:text-lg leading-relaxed">
            {description}
          </p>

          {/* Sub Descriptions */}
          {subDescription && subDescription.length > 0 && (
            <div className="mb-6">
              <h6 className="text-lg sm:text-xl font-semibold text-white mb-3">
                Key Features & Highlights
              </h6>
              <ul className="space-y-2">
                {subDescription.map((subDesc, index) => (
                  <li 
                    key={index} 
                    className="font-normal text-neutral-300 text-xs sm:text-sm md:text-base flex items-start gap-2"
                  >
                    <span className="text-sand mt-1 flex-shrink-0">•</span>
                    <span className="flex-1">{subDesc}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technologies and Action */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6 pt-6 border-t border-white/10">
            {/* Technology Tags */}
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {tags.map((tag) => (
                tag.path ? (
                  <img
                    key={tag.id}
                    src={tag.path}
                    alt={tag.name}
                    className="rounded-lg size-8 sm:size-10 hover-animation hover:scale-110 transition-transform"
                    title={tag.name}
                  />
                ) : (
                  <span
                    key={tag.id}
                    className="px-2 sm:px-3 py-1 bg-white/10 text-sand rounded-full text-xs md:text-sm border border-white/20"
                  >
                    {tag.name}
                  </span>
                )
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <a 
                href={href} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2 bg-white text-black rounded-lg font-medium hover:bg-neutral-200 transition-all duration-300 whitespace-nowrap text-sm sm:text-base"
              >
                View Project
                <img src="assets/arrow-up.svg" className="size-4" alt="arrow" />
              </a>
              <button
                onClick={closeModal}
                className="inline-flex items-center justify-center px-4 sm:px-5 py-2 bg-white/10 text-white rounded-lg font-medium hover:bg-white/20 transition-all duration-300 border border-white/20 text-sm sm:text-base"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectDetails;