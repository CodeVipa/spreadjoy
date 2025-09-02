import { div } from "framer-motion/client";

export default function ProjectsPage() {       


    return(
           <section className="projects-section py-20 px-6 md:px-12 bg-gray-50">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-green-800">
                  Our Projects
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-10">
                  <ProjectCard
                    title="Clean Water Initiative"
                    description="The Clean Water Initiative focuses on providing safe and sustainable water to rural communities. By building wells, installing filtration systems, and promoting hygiene practices, we help reduce waterborne diseases and give families better health and hope for the future."
                    buttonText="Learn More"
                    buttonLink="/projects/water"
                  />
                  <ProjectCard
                    title="Education for All"
                    description="Education for All aims to give every child the opportunity to learn and thrive. We support schools, provide learning materials, and create programs that empower students and teachers, helping communities build a brighter future through knowledge and opportunity."
                    buttonText="Get Involved"
                    buttonLink="/projects/education"
                  />
                  <ProjectCard
                    title="Healthcare Support"
                    description="Healthcare Support works to improve access to essential health services in underserved communities. By providing medical supplies, supporting local clinics, and promoting health education, we help families stay healthy and build stronger, more resilient communities"
                    buttonText="Support Now"
                    buttonLink="/projects/healthcare"
                  />
                </div>
              </section>
    )
 }