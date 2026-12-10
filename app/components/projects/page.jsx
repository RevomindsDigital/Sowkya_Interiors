
"use client";

import Image from "next/image";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Link as ScrollLink } from "react-scroll";

import kitchenClImg from '../../../public/images/kitchen.jpeg'
import windowDoorImg from '../../../public/images/window_door.jpeg'
import funitureImg from '../../../public/images/furniture.jpeg'
import furnishingsImg from '../../../public/images/furnishings.jpeg'
import wardrobesImg from '../../../public/images/wardrobes.jpeg'
import bathwareImg from '../../../public/images/bathware.jpeg'
import lightsImg from '../../../public/images/lights.jpeg'
import tilesImg from '../../../public/images/tiles.jpeg'

import buildingImg from '../../../public/images/contruction_img/buildingImg.png'
import villaImg from '../../../public/images/contruction_img/villaImg.png'
import commercialImg from '../../../public/images/contruction_img/commercialImg.png'
import renovationImg from '../../../public/images/contruction_img/renovationImg.png'
import residentialImg from '../../../public/images/contruction_img/residentialImg.png'
import structuralImg from '../../../public/images/contruction_img/structuralImg.png'


// Keep your existing image imports:
// kitchenClImg, windowDoorImg, funitureImg,
// furnishingsImg, wardrobesImg, bathwareImg,
// lightsImg, tilesImg

// Add your construction images:
// buildingImg, villaImg, commercialImg, renovationImg,
// residentialImg, structuralImg

const interiorProjects = [
  { title: "Kitchen", image: kitchenClImg, category: "Modular Kitchen" },
  { title: "Windows", image: windowDoorImg, category: "Windows & Doors" },
  { title: "Furniture", image: funitureImg, category: "Custom Furniture" },
  { title: "Furnishings", image: furnishingsImg, category: "Home Furnishings" },
  { title: "Wardrobes", image: wardrobesImg, category: "Storage Solutions" },
  { title: "Bathware", image: bathwareImg, category: "Bathroom Design" },
  { title: "Lighting", image: lightsImg, category: "Lighting Design" },
  { title: "Tiles", image: tilesImg, category: "Flooring & Tiles" },
];

const constructionProjects = [
  { title: "Residential Buildings", image: renovationImg, category: "Residential Construction" },
  { title: "Luxury Villas", image: villaImg, category: "Villa Construction" },
  { title: "Commercial Spaces", image: commercialImg, category: "Commercial Construction" },
  { title: "Building Construction", image: buildingImg, category: "Building Projects" },
  { title: "Renovations", image: residentialImg, category: "Renovation Works" },
  { title: "Structural Works", image: structuralImg, category: "Structural Construction" },
];

export default function ProjectsSection() {
  const [activeTab, setActiveTab] = useState("interior");

  const projects =
    activeTab === "interior"
      ? interiorProjects
      : constructionProjects;

  return (
    <section
      id="ongoingProjects"
      className="px-5 pt-16 sm:px-8 lg:px-12 xl:px-[60px] xl:pt-24"
    >
      <div className="mx-auto max-w-[1600px]">

        {/* Heading */}
        <div className="mb-9 flex flex-col gap-5 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#743f00]">
              Our Portfolio
            </p>

            <h2 className="max-w-3xl text-3xl font-bold leading-tight text-[#24211d] sm:text-4xl xl:text-5xl">
              Designs That Speak,
              <span className="text-[#743f00]"> Projects That Shine</span>
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
              Discover our interior design and construction
              projects, where thoughtful planning, quality
              craftsmanship and attention to detail come together.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex w-full rounded-xl bg-[#f3f0eb] p-1.5 sm:w-fit">
            <button
              onClick={() => setActiveTab("interior")}
              className={`cursor-pointer flex-1 rounded-lg px-5 py-3 text-sm font-semibold transition-all duration-300 sm:min-w-[160px] ${
                activeTab === "interior"
                  ? "bg-[#743f00] text-white shadow-md"
                  : "text-gray-600 hover:text-[#743f00]"
              }`}
            >
              Interior Projects
            </button>

            <button
              onClick={() => setActiveTab("construction")}
              className={`cursor-pointer flex-1 rounded-lg px-5 py-3 text-sm font-semibold transition-all duration-300 sm:min-w-[180px] ${
                activeTab === "construction"
                  ? "bg-[#743f00] text-white shadow-md"
                  : "text-gray-600 hover:text-[#743f00]"
              }`}
            >
              Construction
            </button>
          </div>
        </div>

        {/* Active Category Description */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-[#24211d] sm:text-2xl">
              {activeTab === "interior"
                ? "Interior Design"
                : "Construction & Architecture"}
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              {activeTab === "interior"
                ? "Beautiful spaces designed around your lifestyle."
                : "Building strong foundations and inspiring spaces."}
            </p>
          </div>

          <span className="hidden text-sm font-medium text-gray-400 sm:block">
            {projects.length} Projects
          </span>
        </div>

        {/* Projects Grid */}
        <div
          key={activeTab}
          className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4"
        >
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`group relative h-[260px] overflow-hidden rounded-xl bg-gray-200 sm:h-[380px] lg:h-[430px] ${
                index % 4 === 1 || index % 4 === 3
                  ? "lg:translate-y-10"
                  : ""
              }`}
            >
              {/* Project Image */}
              <Image
                src={project?.image}
                alt={project?.title}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent transition-opacity duration-300 group-hover:from-black/90" />

              {/* Project Details */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-3 text-white sm:p-5 lg:p-6">
                <p className="mb-1 text-[9px] font-semibold uppercase tracking-[1.5px] text-[#f2c18a] sm:text-xs">
                  {project.category}
                </p>

                <h4 className="text-lg font-bold sm:text-xl lg:text-2xl">
                  {project.title}
                </h4>

                <ScrollLink
                  to="contactUs"
                  smooth={true}
                  duration={500}
                  offset={-60}
                >
                  <span className="mt-3 inline-flex cursor-pointer items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-white transition-all duration-300 group-hover:gap-3 sm:text-xs">
                    Enquire Now
                    <FontAwesomeIcon icon={faArrowRight} />
                  </span>
                </ScrollLink>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-2xl bg-[#743f00] px-6 py-8 text-center text-white sm:flex-row sm:px-10 sm:text-left">
          <div>
            <h3 className="text-xl font-bold sm:text-2xl">
              Have a Project in Mind?
            </h3>
            <p className="mt-2 text-sm text-white/80">
              Let's transform your vision into reality.
            </p>
          </div>

          <ScrollLink
            to="contactUs"
            smooth={true}
            duration={500}
            offset={-60}
          >
            <button className="whitespace-nowrap rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#743f00] transition-all hover:bg-[#f3e7d8]">
              Get in Touch
              <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
            </button>
          </ScrollLink>
        </div>

      </div>
    </section>
  );
}
