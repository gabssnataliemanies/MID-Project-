import React from "react";

export default function Education({ education }) {
  const safeEducation = Array.isArray(education) ? education : [];
  return (
    <section>
      <div className="container">
        <h2>Education</h2>
        {safeEducation.length ? safeEducation.map((edu, i) => (
          <div key={edu.id ?? i} className="card">
            <h3>{edu.degree ?? "Degree"}</h3>
            <p>{edu.institution ?? "Institution"}</p>
            <p>{edu.period ?? "Period"}</p>
            <p>{edu.description ?? "No Description"}</p>
          </div>
        )) : <p>No education data available.</p>}
      </div>
    </section>
  );
}
