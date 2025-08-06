import React from "react";
import yuvrajresume from "../assets/images/yuvraj.resume.pdf";
const MainContent = () => {
  return (
    <section className="main-section">
    <div className="main-content">
      <div className="content">
        <h1>Yuvraj Singh | Web Developer</h1>
        <p>
          Building Future-Ready Web Solutions with Code, Creativity, and a
          User-Centric Approach
        </p>
        <button className="btn">
          <a href={yuvrajresume} download="yuvraj_resume.pdf">My Resume </a>
        </button>
      </div>
    </div>  
    </section>
  );
};

export default MainContent;
