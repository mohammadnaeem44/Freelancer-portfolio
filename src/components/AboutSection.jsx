import { Briefcase, Code, User } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      {" "}
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary"> Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              Computer System Engineer & 3D Modeler
            </h3>

            <p className="text-muted-foreground">
              A final-year Computer System Engineering student with a passion for software development, AI/ML, and 3D modeling. With over 2.5 years of professional experience as a 3D Modeler at Knight Studio, I specialize in creating optimized 3D assets for Roblox Studio using Blender and Substance Painter.
            </p>

            <p className="text-muted-foreground">
              I'm proficient in software development using Python, C++, C, Java, and MATLAB with project experience ranging from mini operating systems to machine learning-powered healthcare applications. Currently exploring full-stack web development and AI-based mobile applications.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button">
                {" "}
                Get In Touch
              </a>

              <a
                href=""
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg"> Software Development</h4>
                  <p className="text-muted-foreground">
                    Creating applications using Python, C++, C, Java, and MATLAB. From mini operating systems to healthcare applications.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">AI/ML & Computer Vision</h4>
                  <p className="text-muted-foreground">
                    Developing machine learning models for healthcare applications including ECG analysis and medical image processing.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>

                <div className="text-left">
                  <h4 className="font-semibold text-lg">3D Modeling & Design</h4>
                  <p className="text-muted-foreground">
                    Creating optimized 3D assets for Roblox Studio using Blender and Substance Painter with 2.5+ years experience.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
