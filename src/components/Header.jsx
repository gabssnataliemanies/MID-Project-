import React from "react";
import profileImg from "../assets/10RJ_11zon.jpg";

export default function Header({ profile }) {
  return (
    <header className="header-section">
      <div className="header-container">

        {/* FOTO PROFILE */}
        <div className="header-photo-wrapper">
          <img
            src={profileImg}
            alt="Profile"
            className="header-photo"
          />
        </div>

        {/* TEKS PROFILE */}
        <div className="header-text">
          <h1 className="header-name">
            {profile?.name || "Gabriela Natalie Manies"}
          </h1>

          <p className="header-title">
            {profile?.title || "Frontend Developer"}
          </p>

          <p className="header-info">
            {profile?.email || "gabriela.manies@email.com"} |
            {" "} {profile?.phone || "+62 812-3456-7890"} |
            {" "} {profile?.location || "Manado, North Sulawesi"}
          </p>

          <div className="header-links">
            <a href={profile?.github || "#"}>GitHub</a>
            <a href={profile?.linkedin || "#"}>LinkedIn</a>
          </div>
        </div>

      </div>
    </header>
  );
}
