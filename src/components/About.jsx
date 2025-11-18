import React from "react";

export default function About({ bio }) {
  return (
    <section>
      <div className="container">
        <h2>About</h2>

        {bio ? (
          <p className="text-gray-700 leading-relaxed">{bio}</p>
        ) : (
          <p className="text-gray-700 leading-relaxed">
            I am a disciplined and resilient developer who loves creating clean, elegant,
            and functional web experiences. I focus on precision, structure, and clarity in 
            everything I build. Outside of coding, I analyze strategies in movies, think deeply 
            about human behavior, and often observe patterns the way I do in cybersecurity.
            I value professionalism, calmness, and working silently without needing attention.
            I’m also passionate about learning, especially anything related to technology, 
            psychology, and cyber investigations. My goal is simple — to keep improving every day
            while staying grounded, focused, and purpose-driven.
          </p>
        )}

      </div>
    </section>
  );
}
