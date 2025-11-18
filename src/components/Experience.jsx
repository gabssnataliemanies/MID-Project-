import React from "react";
import { Briefcase } from "lucide-react";

export default function Experience({ experiences }) {
  const safeExperiences = Array.isArray(experiences) ? experiences : [];
  return (
    <section>
      <div className="container">
        <h2>Experience</h2>
        {safeExperiences.length ? safeExperiences.map((exp, i) => (
          <div key={exp.id ?? i} className="card">
            <h3>{exp.position ?? "Frontend Developer"}</h3>
            <p>{exp.company ?? "Company Name"}</p>
            <p>{exp.period ?? "Period"}</p>
            <p>{exp.description ?? "No Description"}</p>
          </div>
        )) : <p>No experiences available.</p>}
      </div>
    </section>
  );
}
