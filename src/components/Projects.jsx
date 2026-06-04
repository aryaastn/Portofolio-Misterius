import { useState } from "react";

import payrollImage from "../assets/payroll.png";
import burgerImage from "../assets/Screenshot.png";
import creativeImage from "../assets/creative.png";

/* PAYROLL GALLERY */
import payroll1 from "../assets/Project/Project 1/payroll.png";
import payroll2 from "../assets/Project/Project 1/payroll2.jpeg";
import payroll3 from "../assets/Project/Project 1/payroll3.jpeg";
import payroll4 from "../assets/Project/Project 1/payroll4.jpeg";
import payroll5 from "../assets/Project/Project 1/payroll5.jpeg";

/* BURGER GALLERY */
import burger1 from "../assets/Project/Project 2/1.png";
import burger2 from "../assets/Project/Project 2/2.png";
import burger3 from "../assets/Project/Project 2/4.png";
import burger4 from "../assets/Project/Project 2/9.png";
import burger5 from "../assets/Project/Project 2/12.png";
import burger6 from "../assets/Project/Project 2/burger-blacksinyo.jpeg";
import burger7 from "../assets/Project/Project 2/burger-pulau.jpeg";
import burger8 from "../assets/Project/Project 2/burger-2.jpeg";
import burger9 from "../assets/Project/Project 2/burger-3.jpeg";
import burger10 from "../assets/Project/Project 2/PRO.png";

/* CREATIVE GALLERY */
import creative1 from "../assets/Project/Project 3/rke-1.png";
import creative2 from "../assets/Project/Project 3/rke-2.png";
import creative3 from "../assets/Project/Project 3/21.png";
import creative4 from "../assets/Project/Project 3/32.png";
import creative5 from "../assets/Project/Project 3/33.png";

function Projects() {

  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [startPosition, setStartPosition] = useState({ x: 0, y: 0 });
  
  const projects = [
    {
      title: "Automated Payroll System",
      category: "HR & Operations",
      link: "https://docs.google.com/spreadsheets/d/1k2RHsexSQKmjTd-yc3ks8i7RuJjvHd2uluabmtqHFz0/edit?usp=sharing",
      image: payrollImage,

      images: [
        payroll1,
        payroll2,
        payroll3,
        payroll4,
        payroll5,
      ],

      problem:
        " manual payroll processes are time-consuming and prone to errors, leading to inefficiencies and potential inaccuracies in employee compensation.",

      solution:
        "Developed an automated payroll system using Google Sheets and Apps Script to streamline payroll processing, improve accuracy, and reduce manual effort.",
      impact: [
        "Increased efficiency by automating payroll calculations and processes",
        "Reduced errors and improved accuracy in employee compensation",
        "Saved time for HR staff, allowing them to focus on strategic initiatives",
      ],
    },

    {
      title: "PROPERBURG",
      category: "Bussiness & Branding",

      image: burgerImage,

      images: [
        burger1,
        burger2,
        burger3,
        burger4,
        burger5,
        burger6,
        burger7,
        burger8,
        burger9,
        burger10,
      ],

      problem:
        "ProperBurger, a local burger joint, needed to establish a strong brand identity and create visually appealing promotional materials to attract customers and stand out in a competitive market.",

      solution:
        "Developed a branding strategy including logo design, packaging concepts, and promotional visuals.",

      impact: [
        "Established a strong brand identity",
        "Improved visual consistency",
        "Enhanced customer engagement",
      ],
    },

    {
      title: "Event Promotion & Creative Design",
      category: "creative & Promotions",

      image: creativeImage,

      images: [
        creative1,
        creative2,
        creative3,
        creative4,
        creative5,
    ],

      problem:
        "Events need visually appealing communication and promotional content to attract attendees.",

      solution:
        "Designed posters, created content concepts, and edited event highlight videos for social media.",

      impact: [
        "Increased audience engagement",
        "Enhanced event branding",
        "Supported promotional activities",
      ],
    },
  ];

  return (
    <section
      id="projects"
      className="px-6 md:px-10 py-24 bg-black text-white"
    >

      <div className="max-w-6xl mx-auto">

        {/* TITLE */}
        <div className="mb-16 text-center">

          <p className="text-purple-400 uppercase tracking-[0.3em] mb-4">
            Projects
          </p>

          <h2 className="text-4xl md:text-6xl font-bold">

            Click Below To
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              {" "}Explore The Project 
            </span>

          </h2>

        </div>

        {/* PROJECTS */}
        <div className="space-y-10">

          {projects.map((project, index) => (

            <div
              key={index}
              onClick={() => setSelectedProject(project)}
              className="
                p-8 md:p-12
                rounded-3xl
                border border-white/10
                bg-white/5
                backdrop-blur-xl
                hover:border-purple-500/30
                transition
                duration-300
                cursor-pointer
              "
            >

              {/* IMAGE */}
              <div className="overflow-hidden rounded-2xl mb-8">

                <img
                  src={project.image}
                  alt={project.title}
                  className="
                    w-full
                    h-[250px]
                    object-cover
                    hover:scale-105
                    transition
                    duration-700
                  "
                />

              </div>

              {/* CATEGORY */}
              <p className="text-purple-400 text-sm uppercase tracking-[0.2em]">
                {project.category}
              </p>

              {/* TITLE */}
              <h3 className="text-3xl font-bold mt-4">
                {project.title}
              </h3>

              {/* PROBLEM */}
              <div className="mt-8">

                <h4 className="text-xl font-semibold mb-3">
                  Problem
                </h4>

                <p className="text-zinc-400 leading-relaxed">
                  {project.problem}
                </p>

              </div>

              {/* SOLUTION */}
              <div className="mt-8">

                <h4 className="text-xl font-semibold mb-3">
                  Solution
                </h4>

                <p className="text-zinc-400 leading-relaxed">
                  {project.solution}
                </p>

              </div>

              {/* IMPACT */}
              <div className="mt-8">

                <h4 className="text-xl font-semibold mb-3">
                  Impact
                </h4>

                <ul className="space-y-3">

                  {project.impact.map((item, i) => (

                    <li
                      key={i}
                      className="text-zinc-400 flex items-center gap-3"
                    >

                      <div className="w-2 h-2 rounded-full bg-purple-400" />

                      {item}

                    </li>

                  ))}

                </ul>

              </div>
{project.link && (

  <a
    href={project.link}
    target="_blank"
    rel="noopener noreferrer"
    className="
      inline-flex
      items-center
      gap-3
      mt-8
      px-6
      py-3
      rounded-2xl
      bg-purple-500/20
      border border-purple-500/30
      hover:bg-purple-500/30
      transition
    "
  >
    View Project
  </a>

)}
            </div>

          ))}

        </div>

      </div>

      
{selectedProject && (

  <div
    className="
      fixed inset-0
      bg-black/80
      backdrop-blur-sm
      z-50
      flex items-center justify-center
      p-6
    "
    onClick={() => {
      setSelectedProject(null);
    }}
  >

    <div
      className="
        max-w-5xl
        w-full
        bg-zinc-900
        border border-white/10
        rounded-3xl
        p-8
        overflow-y-auto
        max-h-[90vh]
      "
      onClick={(e) => e.stopPropagation()}
    >

      {/* HEADER */}
      <div className="flex items-center justify-between mb-8">

        <div>

          <p className="text-purple-400 uppercase tracking-[0.2em] text-sm">
            {selectedProject.category}
          </p>

          <h3 className="text-3xl font-bold mt-2">
            {selectedProject.title}
          </h3>

        </div>

        {/* CLOSE PROJECT MODAL */}
        <button
          onClick={(e) => {
            e.stopPropagation();

            setSelectedProject(null);
          }}
          className="
            text-zinc-400
            hover:text-white
            transition
            text-4xl
            cursor-pointer
          "
        >
          ×
        </button>

      </div>

      {/* GALLERY */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {selectedProject.images.map((image, index) => (

          <div
            key={index}
            className="
              overflow-hidden
              rounded-2xl
              border border-white/10
            "
          >

            <img
              src={image}
              alt=""

              onClick={() => {
                setSelectedImage(image);
                setZoom(1);
                setPosition({ x: 0, y: 0 });
              }}

              className={`
                w-full
                ${
                  selectedProject.title === "Sistem Payroll Otomatis"
                    ? "aspect-video"
                    : "h-[750px]"
                }
                object-cover
                hover:scale-105
                transition
                duration-500
                cursor-pointer
              `}
            />

          </div>

        ))}

      </div>

    </div>

  </div>

)}


{selectedImage && (

  <div
    className="
      fixed inset-0
      bg-black/90
      backdrop-blur-sm
      z-[999]
      flex items-center justify-center
      p-6
      overflow-hidden
    "

    onWheel={(e) => {
      e.stopPropagation();

      if (e.deltaY < 0) {
        setZoom((prev) => Math.min(prev + 0.2, 5));
      } else {
        setZoom((prev) => Math.max(prev - 0.2, 1));
      }
    }}

    onMouseMove={(e) => {
      if (!isDragging) return;

      setPosition({
        x: e.clientX - startPosition.x,
        y: e.clientY - startPosition.y,
      });
    }}

    onMouseUp={() => setIsDragging(false)}

    onMouseLeave={() => setIsDragging(false)}
  >

    {/* CLOSE IMAGE VIEWER */}
    <button
      onClick={(e) => {
        e.stopPropagation();

        setSelectedImage(null);
        setZoom(1);
        setPosition({ x: 0, y: 0 });
      }}
      className="
        fixed
        top-6
        right-6
        z-[1000]
        text-white
        text-5xl
        hover:scale-110
        transition
        cursor-pointer
      "
    >
      ×
    </button>

    {/* IMAGE */}
    <img
      src={selectedImage}
      alt=""

      draggable={false}

      onClick={(e) => e.stopPropagation()}

      onMouseDown={(e) => {
        e.preventDefault();

        setIsDragging(true);

        setStartPosition({
          x: e.clientX - position.x,
          y: e.clientY - position.y,
        });
      }}

      className={`
        max-w-full
        max-h-full
        rounded-2xl
        object-contain
        select-none
        ${isDragging ? "cursor-grabbing" : "cursor-grab"}
      `}

      style={{
        transform: `
          translate(${position.x}px, ${position.y}px)
          scale(${zoom})
        `,
      }}
    />

  </div>

)}
    </section>
  );
}

export default Projects;