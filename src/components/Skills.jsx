import React from "react";

export default function Skills({ skills }) {
  const safeSkills = Array.isArray(skills) ? skills : [];
  return (
    <section>
      <div className="container">
        <h2>Skills</h2>
        <div className="skills-container">
          {safeSkills.length ? safeSkills.map((skill, i) => (
            <span key={skill.id ?? i} className="skill-pill">{skill.name ?? "Skill"}</span>
          )) : <p>No skills available.</p>}
        </div>
      </div>
    </section>
  );
}
