import React, { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

const skills = [
  {
    skill: "JavaScript",
    level: "intermediate",
    color: "#FED16A",
  },
  {
    skill: "NodeJS & ExpressJS",
    level: "intermediate",
    color: "#568F87",
  },
  {
    skill: "HTML-CSS",
    level: "Proficient",
    color: "#7ADAA5",
  },
  {
    skill: "React",
    level: "Beginner",
    color: "#00809D",
  },
  {
    skill: "API Development",
    level: "intermediate",
    color: "#E43636",
  },
];

const contacts = [
  {
    platform: "github",
    icon: "./assets/github.svg",
    link: "https://github.com/Maanlicht91",
  },
  {
    platform: "linkedin",
    icon: "./assets/linkedin.svg",
    link: "https://www.linkedin.com/in/aynur-demir-a2a819134/",
  },
  {
    platform: "mail",
    icon: "./assets/mail.svg",
    link: "mailto:aynurdemir1991@hotmail.com",
  },
  {
    platform: "x",
    icon: "./assets/x.svg",
    link: "https://x.com/MaanLiCht91",
  },
  {
    platform: "instagram",
    icon: "./assets/instagram.svg",
    link: "https://www.instagram.com/codealltogether/",
  },
];

const App = () => {
  return (
    <div className="container">
      <Card />
    </div>
  );
};

const Card = () => {
  return (
    <div className="border">
      <Photo photoSrc="./assets/profile.PNG" />
      <Description
        name="Aynur Demir"
        introduction="English teacher in a government school and Junior Full-Stack Developer (Self-taught).
         I am taking courses from Udemy to improve my coding
        skills. My goal is to switch my job to Full-Stack Developer. That's my
        dream and dedication. Also I like playing games, watching shows and even
        football."
      />
      <Skill />
      <Contact />
    </div>
  );
};

const Photo = ({ photoSrc }) => {
  return <img src={photoSrc} alt="profile" className="profile-photo" />;
};

const Description = ({ name, introduction }) => {
  return (
    <div className="description">
      <h2> {name} </h2>
      <p>{introduction}</p>
    </div>
  );
};

const Skill = () => {
  return (
    <>
      {skills && (
        <>
          <h2>My Skills</h2>
          <ul className="skill-list">
            {skills.map((skill) => (
              <SkillList skillObj={skill} key={skill.skill} />
            ))}
          </ul>
        </>
      )}
    </>
  );
};

const SkillList = ({ skillObj }) => {
  const beginner = skillObj.level === "Beginner" && "👶";
  const intermediate = skillObj.level === "intermediate" && "💪";
  const proficient = skillObj.level === "Proficient" && "😎";
  return (
    <li style={{ backgroundColor: skillObj.color }}>
      {skillObj.skill} {beginner || intermediate || proficient}
    </li>
  );
};

const Contact = () => {
  return (
    <>
      <h2>Contact me</h2>
      {contacts && (
        <ul className="contact-list">
          {contacts.map((contact) => {
            return <ContactList contactObj={contact} key={contact.platform} />;
          })}
        </ul>
      )}
    </>
  );
};

const ContactList = ({ contactObj }) => {
  return (
    <li>
      <a href={contactObj.link} target="_blank" rel="noreferrer">
        <img src={contactObj.icon} alt={contactObj.platform} />
      </a>
    </li>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
