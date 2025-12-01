"use client";

import { Mail, Phone, MapPin, Globe } from "lucide-react";
import Image from "next/image";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="w-full shadow bg-white">
        <nav className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold text-indigo-600">
            Prakash Chander Rathee
          </h1>
          <ul className="flex space-x-6 text-gray-700 font-medium">
            <li>
              <a href="#about" className="hover:text-indigo-600">
                About
              </a>
            </li>
            <li>
              <a href="#freelancer" className="hover:text-indigo-600">
                Freelancer
              </a>
            </li>
            <li>
              <a href="#projects" className="hover:text-indigo-600">
                Projects
              </a>
            </li>
            <li>
              <a href="#experience" className="hover:text-indigo-600">
                Experience
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-indigo-600">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <section className="flex flex-col md:flex-row items-center justify-center text-center md:text-left py-20 px-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
        <div className="mb-6 md:mb-0 md:mr-12">
          <Image
            src="/prakash.jpeg"
            alt="prakash"
            width={200}
            height={200}
            className="rounded-full shadow-xl border-4 border-white"
          />
        </div>

        {/* Text */}
        <div>
          <h2 className="text-5xl font-extrabold mb-4">
            {" "}
            Prakash Chander Rathee
          </h2>
          <p className="text-2xl font-semibold text-yellow-300 mb-6">
            🚀 Independent Freelancer | Full-Stack Developer
          </p>
          <p className="text-lg max-w-xl mb-6">
            Helping clients worldwide build powerful web applications using
            <span className="font-semibold">
              {" "}
              Next.js, React, Tailwind CSS, and Node.js
            </span>
            .
          </p>

          <div className="flex flex-col gap-2 text-sm md:text-base text-white">
            <span className="flex items-center gap-2">
              <Mail size={18} /> pcrathee0238@gmail.com
            </span>
            <span className="flex items-center gap-2">
              <Phone size={18} /> +91-8901522847
            </span>
            <span className="flex items-center gap-2">
              <Phone size={18} /> +91- 9729010453
            </span>

            <span className="flex items-center gap-2">
              <MapPin size={18} /> VPO- Behlba Pana Khas, Near Booster Station,
              Maham, Rohtak
            </span>
          </div>
        </div>
      </section>

      <section id="about" className="max-w-6xl mx-auto py-16 px-6">
        <h3 className="text-2xl font-bold mb-6 text-indigo-600">About Me</h3>
        <div className="md:flex md:items-center md:gap-10">
          <div>
            <p className="text-lg leading-relaxed">
              I am a passionate developer and{" "}
              <span className="font-semibold text-purple-600">freelancer </span>
              with 25+ years of experience in building scalable, responsive web
              applications. I thrive on delivering high-quality projects
              tailored to client needs.
            </p>
            <p className="mt-4 font-medium">
              🎓 MCA, Maharashi Dayanand University, Rohtak, Haryana (1992)
            </p>
          </div>
        </div>
      </section>

      {/* Freelancer Section */}
      <section id="freelancer" className="bg-indigo-50 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-2xl font-bold mb-6 text-indigo-600">
            Why Hire Me as a Freelancer?
          </h3>
          <p className="text-lg text-gray-700 mb-10">
            I provide end-to-end solutions for businesses and individuals,
            ensuring
            <span className="font-semibold text-indigo-600">
              {" "}
              high performance, clean UI, and scalable architecture
            </span>
            .
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Web Development",
                desc: "Custom websites & apps built with Next.js, React, and Tailwind.",
              },
              {
                title: "Full-Stack Solutions",
                desc: "Frontend + backend with Node.js, Express & databases.",
              },
              {
                title: "Freelance Flexibility",
                desc: "Timely delivery, clear communication & long-term support.",
              },
            ].map((service, idx) => (
              <div
                key={idx}
                className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition"
              >
                <h4 className="text-xl font-semibold mb-3 text-indigo-600">
                  {service.title}
                </h4>
                <p className="text-gray-700">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="bg-gray-100 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-2xl font-bold mb-10 text-indigo-600">
            Smart Projects
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "TravelMate – Transport & Tour Booking",
                desc: "Next.js & Tailwind based platform with booking, live tracking, and payments.",
              },
              {
                title: "Task Master – Productivity App",
                desc: "Kanban board with drag-and-drop & CRUD tasks. Built using JS + Redux.",
              },
              {
                title: "Doctor Finder – Healthcare Search",
                desc: "Healthcare search app with filters. Built in Next.js + SQLite.",
              },
              {
                title: "E-Commerce Dashboard",
                desc: "Admin panel for product & order management with analytics.",
              },
            ].map((project, idx) => (
              <div
                key={idx}
                className="bg-white shadow rounded-xl p-6 hover:shadow-lg transition"
              >
                <h4 className="text-xl font-semibold mb-3">{project.title}</h4>
                <p className="text-gray-700">{project.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="max-w-6xl mx-auto py-16 px-6">
        <h3 className="text-2xl font-bold mb-6 text-indigo-600">
          Freelance Experience
        </h3>
        <div className="space-y-6">
          <div>
            <h4 className="text-xl font-semibold">
              Independent Freelancer – Full-Stack Developer
            </h4>
            <p className="text-gray-600">2014 – Present</p>
            <ul className="list-disc ml-6 mt-2 text-gray-700">
              <li>
                Delivered 25+ freelance projects for international clients.
              </li>
              <li>
                Specialized in booking systems, dashboards, and healthcare apps.
              </li>
              <li>
                Provided long-term support & scaling solutions as a solo
                freelancer.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-indigo-600 text-white py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-2xl font-bold mb-6">Get in Touch</h3>
          <p className="mb-8">
            I’m available for freelance work. Let’s discuss your project!
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-6 text-lg">
            <p className="flex items-center gap-2">
              <Mail /> pcrathee0238@gmail.com
            </p>
            <p className="flex items-center gap-2">
              <Phone /> +91-8901522847
            </p>
            <p className="flex items-center gap-2">
              <Phone /> +91-9729010453
            </p>

            <p className="flex items-center gap-2">
              <MapPin /> Rohtak, Haryana, India
            </p>
            <p className="flex items-center gap-2">
              <Globe /> Available Worldwide
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 bg-gray-200 text-gray-700">
        © {new Date().getFullYear()} Prakash Chander Rathee | Freelancer
        Portfolio
      </footer>
    </div>
  );
}
