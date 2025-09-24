import "./Typewriter.css";
import React, { useState, useEffect } from "react";

const roles = [
  "Robust Cybersecurity Suites",
  "Open-Source Digital Public Goods",
  "Privacy-First Communication Platforms",
  "Supply Chain Transparency Software",
  "Low-Code/No-Code Development Tools",
  "Digital Preservation Platforms",
  "Interoperability Frameworks for Healthcare",
  "Waste Reduction & Circular Economy Platforms",
  "Civic Engagement & Voting Systems",
  "Real-Time Translation Services",
];

const Typewriter = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout;

    if (!deleting && displayed.length < currentRole.length) {
      timeout = setTimeout(() => {
        setDisplayed(currentRole.slice(0, displayed.length + 1));
      }, 80);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => {
        setDisplayed(currentRole.slice(0, displayed.length - 1));
      }, 40);
    } else if (!deleting && displayed.length === currentRole.length) {
      timeout = setTimeout(() => setDeleting(true), 1200);
    } else if (deleting && displayed.length === 0) {
      timeout = setTimeout(() => {
        setDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 400);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex]);

  return (
    <span style={{ color: "#007bff", fontWeight: "bold" }}>
      {displayed}
      <span className="typewriter-cursor">|</span>
    </span>
  );
};

export default Typewriter;