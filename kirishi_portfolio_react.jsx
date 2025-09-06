import React from "react";

// Single-file React portfolio component using Tailwind CSS utilities
// Assumes Tailwind is available in the project. Replace profileSrc with an actual URL if needed.

export default function KirishiPortfolio() {
  const profileSrc = "/mnt/data/WhatsApp Image.jpg"; // change if you host the image elsewhere

  return (
    <div className="min-h-screen bg-white text-gray-800 px-6 py-12">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl border border-gray-100 overflow-hidden">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 p-8 md:p-10">
          {/* Profile card */}
          <div className="flex-shrink-0">
            <img
              src={profileSrc}
              alt="Kirishi Varthana"
              className="w-36 h-36 rounded-full object-cover border-4 border-lavender-400 shadow-md"
              style={{ borderColor: "#C8A2C8" }}
            />
          </div>

          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl font-serif font-bold">Kirishi Varthana S</h1>
            <p className="mt-1 text-sm text-gray-600">Sankarankovil, Tamil Nadu, India</p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a href="mailto:kirishivarthanasri@gmail.com" className="text-sm underline">kirishivarthanasri@gmail.com</a>
              <span className="text-sm">•</span>
              <a href="tel:+919787458286" className="text-sm">+91 97874 58286</a>
              <span className="text-sm">•</span>
              <a href="#projects" className="text-sm font-medium underline">Projects</a>
            </div>

            <div className="mt-6 flex gap-3 flex-wrap">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold" style={{background: "#F6EFF8", color: "#6E2E6A"}}>B.E. Biomedical Engineering</span>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold" style={{background: "#F6EFF8", color: "#6E2E6A"}}>Student (2022 - 2026)</span>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100">
          <div className="p-8 md:p-10 space-y-8">
            {/* About */}
            <section id="about">
              <h2 className="text-2xl font-semibold mb-3" style={{color: "#6E2E6A"}}>About Me</h2>
              <p className="text-gray-700 leading-relaxed">I am a passionate Biomedical Engineering student focused on biomedical optics and medical device prototyping. I enjoy building hardware-software prototypes (Arduino, sensors, IoT) and applying data analytics for health monitoring. Currently developing non-invasive monitoring solutions and expanding my skills in machine learning and data analytics.</p>
            </section>

            {/* Education */}
            <section id="education">
              <h2 className="text-xl font-semibold mb-3" style={{color: "#6E2E6A"}}>Education</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold">P.S.R. Engineering College</h3>
                  <p className="text-sm text-gray-600">B.E. in Biomedical Engineering (Nov 2022 - May 2026)</p>
                  <p className="text-sm text-gray-600">CGPA: 8.06 / 10</p>
                </div>
                <div>
                  <h3 className="font-semibold">Government Higher Secondary School</h3>
                  <p className="text-sm text-gray-600">Senior Secondary (Class XII) — Percentage: 66.3</p>
                </div>
              </div>
            </section>

            {/* Projects */}
            <section id="projects">
              <h2 className="text-xl font-semibold mb-3" style={{color: "#6E2E6A"}}>Projects</h2>

              <div className="bg-gray-50 border border-gray-100 rounded-lg p-4">
                <h3 className="font-semibold">IoT-based Non-invasive Cortisol Monitoring Device (GSR)</h3>
                <ul className="list-disc pl-5 mt-2 text-gray-700">
                  <li>Developed a cortisol monitoring device using C (Arduino IDE) and GSR sensor.</li>
                  <li>Non-invasive monitoring that aids stress tracking and health analytics.</li>
                  <li>Real-time data transmission via IoT for remote monitoring dashboards.</li>
                </ul>
              </div>
            </section>

            {/* Internships */}
            <section id="internships">
              <h2 className="text-xl font-semibold mb-3" style={{color: "#6E2E6A"}}>Internships</h2>
              <ul className="list-none space-y-2 text-gray-700">
                <li><strong>Sangene BioTech — Bangalore (online)</strong> — Nanotechnology training</li>
                <li><strong>Nexus Global Solutions — Coimbatore</strong> — Cyber security training</li>
                <li><strong>Government Hospital — Thoothukudi</strong> — Biomedical engineering intern</li>
                <li><strong>Novitech R&D Pvt. Ltd. — Coimbatore (online)</strong> — Data Analytics training</li>
              </ul>
            </section>

            {/* Certifications */}
            <section id="certifications">
              <h2 className="text-xl font-semibold mb-3" style={{color: "#6E2E6A"}}>Certifications</h2>
              <div className="grid md:grid-cols-2 gap-4 text-gray-700">
                <ul className="list-disc pl-5">
                  <li>Campus Ambassador — Skill Intern</li>
                  <li>Nano Technology — Technook</li>
                  <li>ChatGPT Certified — TNX Pvt. Ltd.</li>
                  <li>Machine Learning — Novitech R&D Pvt. Ltd.</li>
                </ul>
                <ul className="list-disc pl-5">
                  <li>AI-Conclave — District Administration</li>
                  <li>ISFTE — Paper Presentation participant</li>
                  <li>Advanced critical care equipment training — KAV Biomedical</li>
                </ul>
              </div>
            </section>

            {/* Skills & Languages */}
            <section id="skills">
              <div className="md:flex md:gap-10">
                <div className="md:flex-1">
                  <h2 className="text-xl font-semibold mb-3" style={{color: "#6E2E6A"}}>Technical Skills</h2>
                  <ul className="list-disc pl-5 text-gray-700">
                    <li>Programming: C, C++, JavaScript</li>
                    <li>Web: HTML</li>
                    <li>Database: MongoDB</li>
                    <li>Equipment Handling & Data Analytics</li>
                  </ul>
                </div>

                <div className="md:flex-1 mt-6 md:mt-0">
                  <h2 className="text-xl font-semibold mb-3" style={{color: "#6E2E6A"}}>Languages</h2>
                  <ul className="list-disc pl-5 text-gray-700">
                    <li>Tamil (Native)</li>
                    <li>English (Fluent)</li>
                    <li>Malayalam (Conversational)</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Volunteer */}
            <section id="volunteer">
              <h2 className="text-xl font-semibold mb-3" style={{color: "#6E2E6A"}}>Volunteer</h2>
              <p className="text-gray-700">Treasurer — BME Association (2023–2026)</p>
            </section>

            {/* Contact */}
            <section id="contact">
              <h2 className="text-xl font-semibold mb-3" style={{color: "#6E2E6A"}}>Contact</h2>
              <p className="text-gray-700 mb-4">I’m open to internships, collaborations on biomedical projects, and freelance prototyping work. Reach out using the contact details above or send a message below.</p>

              <form className="grid gap-3 sm:grid-cols-2">
                <input type="text" placeholder="Your name" className="p-3 rounded-lg border border-gray-200 focus:outline-none" />
                <input type="email" placeholder="Your email" className="p-3 rounded-lg border border-gray-200 focus:outline-none" />
                <textarea placeholder="Message" className="p-3 rounded-lg border border-gray-200 focus:outline-none sm:col-span-2" rows={4}></textarea>
                <button type="submit" className="sm:col-span-2 py-3 rounded-lg font-semibold" style={{background: "#C8A2C8", color: "white"}}>Send Message</button>
              </form>
            </section>

            <footer className="text-center text-xs text-gray-500 mt-6">© {new Date().getFullYear()} Kirishi Varthana — Portfolio</footer>
          </div>
        </div>
      </div>
    </div>
  );
}
