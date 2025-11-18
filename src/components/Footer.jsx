import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer({ social = {}, email = "" }) {
  return (
    <footer className="bg-black text-white py-12 border-t border-gray-800">
      <div className="container mx-auto px-4 text-center">
        <h3 className="text-xl font-bold mb-4">Let's Connect</h3>
        <div className="flex justify-center gap-6 mb-6">
          <a
            href={social.github ?? "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg bg-gray-800 hover:bg-gray-700"
          >
            <Github size={24} />
          </a>
          <a
            href={social.linkedin ?? "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg bg-gray-800 hover:bg-gray-700"
          >
            <Linkedin size={24} />
          </a>
          <a
            href={`mailto:${email ?? ""}`}
            className="p-3 rounded-lg bg-gray-800 hover:bg-gray-700"
          >
            <Mail size={24} />
          </a>
        </div>
        <p className="text-gray-500">© 2024 Gabriela Natalie Manies. All rights reserved.</p>
      </div>
    </footer>
  );
}
