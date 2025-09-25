import React from "react";
import "./App.css";
import profile from "./assets/profile.png";


function JobEntry(props) {
  return (
    <div className="job">
      <div className="job-year">{props.year}</div>
      <div className="job-body">
        <h4 className="job-role">{props.title}</h4>
        <div className="job-company">{props.company}</div>
        <ul>
          <li>{props.task1}</li>
          {props.task2 && <li>{props.task2}</li>}
          {props.task3 && <li>{props.task3}</li>}
          {props.task4 && <li>{props.task4}</li>}
        </ul>
      </div>
    </div>
  );
}


function Sidebar() {
  return (
    <div className="sidebar">
      <div className="profile-pic">
        <img src={profile} alt="profile" />
      </div>

      <h1 className="name">Jose Miguel Garcia</h1>

      <div className="box">
        <div className="box-title">Contact</div>
        <div className="box-content contact-info">
          <p className="muted">Address</p>
          <p className="light">Bulaon City of San Fernando Pampanga</p>
          <p className="muted">Phone</p>
          <p className="light">09214444591</p>
          <p className="muted">E-mail</p>
          <p className="light">jmgarcia3005@gmail.com</p>
        </div>
      </div>

      <div className="box">
        <div className="box-title">Skills</div>
        <div className="box-content">
          <ul>
            <li>Adapt quickly to new technologies and work environments.</li>
            <li>Proficient in Web Development: HTML, CSS, JavaScript, Bootstrap, and React.</li>
            <li>Database management and optimization with MySQL.</li>
            <li>Problem-solving and debugging complex issues efficiently.</li>
            <li>Basic knowledge of version control using GitHub.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}


function Main() {
  return (
    <div className="main">
      <section className="summary">
        <p>
          Versatile Full-Stack Developer skilled in both front-end and back-end technologies, aiming
          to enhance user experience and streamline web application performance in a forward-thinking company.
        </p>
      </section>

      <section className="content-section">
        <div className="section-title-wrap">
          <h2 className="section-title">Education</h2>
        </div>

        <div className="entry-row">
          <div className="entry-left"></div>
          <div className="entry-right">
            <h3 className="degree">University Of Assumption / BS in Information Technology</h3>
            <p className="school">2023 - Present, Del Pilar, Unisite Subdivision, San Fernando City, 2000, Pampanga</p>
          </div>
        </div>

        <div className="entry-row">
          <div className="entry-left"></div>
          <div className="entry-right">
            <h3 className="degree">Colegio De Sebastian / ABM Senior High School</h3>
            <p className="school">2021 - 2023, MacArthur Hwy, San Fernando City, 2000 Pampanga</p>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="section-title-wrap">
          <h2 className="section-title">Experience</h2>
        </div>

        <JobEntry
          year="2024 - present"
          title="Nuat Thai San Fernando Social Media Manager"
          company="Family franchise business"
          task1="Created and managed social media content across Facebook."
          task2="Designed posters, flyers, and discount promotions for online campaigns."
        />

        <JobEntry
          year="2023"
          title="DSWD / Work Immersion Student"
          company="Department of Social Welfare and Development"
          task1="Organized, labeled, and attached documents for processing."
          task2="Maintained accurate numbering and filing of official papers."
          task3="Assisted in inventory and tracking of office supplies."
          task4="Supported staff in administrative tasks and coordination of reports."
        />

         <JobEntry
          year="2020 - present"
          title="Ryjen Carwash Social Media Manager"
          company="Family business"
          task1="Created and managed social media content across Facebook."
          task2="Designed posters, flyers, and discount promotions for online campaigns."
        />
      </section>
    </div>
  );
}


export default function App() {
  return (
    <div className="resume">
      <Sidebar />
      <Main />
    </div>
  );
}
