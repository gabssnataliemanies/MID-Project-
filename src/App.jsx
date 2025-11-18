import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import About from "./components/About";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Footer from "./components/Footer";

export default function App() {
  const [profile, setProfile] = useState(null);
  const [experiences, setExperiences] = useState([]);
  const [education, setEducation] = useState([]);
  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const pr = await fetch("http://localhost:3000/profile").then(r => r.json());
        const ex = await fetch("http://localhost:3000/experiences").then(r => r.json());
        const ed = await fetch("http://localhost:3000/education").then(r => r.json());
        const sk = await fetch("http://localhost:3000/skills").then(r => r.json());
        const pj = await fetch("http://localhost:3000/projects").then(r => r.json());

        setProfile(pr || {});
        setExperiences(Array.isArray(ex) ? ex : []);
        setEducation(Array.isArray(ed) ? ed : []);
        setSkills(Array.isArray(sk) ? sk : []);
        setProjects(Array.isArray(pj) ? pj : []);
      } catch (err) {
        console.log("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 text-gray-800">
        Loading...
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 text-gray-800">
        Gagal ambil data. Pastikan JSON Server nyala.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Header profile={profile} />
      <About bio={profile.bio ?? "No bio available."} />
      <Experience experiences={experiences} />
      <Education education={education} />
      <Skills skills={skills} />
      <Projects projects={projects} />
      <Footer social={profile.social ?? {}} email={profile.email ?? ""} />
    </div>
  );
}
