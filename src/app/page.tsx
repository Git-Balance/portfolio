// import Image from "next/image";
// import "./style.module.scss"
import "./style.scss";
// import CollegeEducation from "@components/CollegeEducation/CollegeEducation";
import TopInfo from "@components/TopInfo/TopInfo";
import Project from "@components/Project/Project";
import BottomInfo from "@components/BottomInfo/BottonInfo";

export default function Home() {
  return (
    <div className="rootDiv">
      <div className="content">
        <TopInfo
          name="David Bond"
          photo_src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1738&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" // TODO: Add real photo
          technologies={["Python", "C", "Odin"]}>
          I am a UC Irvine sophmore studying computer science. I enjoy experimenting with game engines and graphics libraries like <a href="https://www.raylib.com/">Raylib</a> and <a href="https://godotengine.org/">Godot</a>.
        </TopInfo>
        <div className="projects">
          <h2>Projects</h2>
          <Project
            name="Tiny Renderer"
            photo_src="https://raw.githubusercontent.com/Git-Balance/tiny-renderer-tutorial/refs/heads/main/log/lesson1_cleanwireframe.png"
            photo_alt="Image that shows a wireframe image of an enemy from Diablo 3, generated using renderer made from tutorial"
            github_link="https://github.com/Git-Balance/tiny-renderer-tutorial"
          >
            Using <a href="https://haqr.eu/tinyrenderer/">the TinyRenderer course by Dmitry V. Sokolov</a>, I wrote renderer that turns <a href="https://en.wikipedia.org/wiki/Wavefront_.obj_file">wavefront .obj files</a> into a 2d image of a model. The course used C++ and a library that can create and edit <a href="https://en.wikipedia.org/wiki/Wavefront_.obj_file">TGA files</a>, while everything else (drawing lines, loading files, etc.) was written from scratch.
          </Project>
          <Project
            name="Falling Through Gravity"
            photo_src="https://raw.githubusercontent.com/Git-Balance/dodge-through-gravity/refs/heads/master/display/example.png"
            photo_alt="Image of Falling Through Gravity game"
            github_link="https://github.com/Git-Balance/dodge-through-gravity"
          >
            A minigame where the player has to dodge falling objects by flipping the gravity on their character
          </Project>
        </div>
        <h2>Work Experience</h2>
        <div className="sdscInternshipWork">
          <h3>Research Experience for High School Students</h3>
          <p>
            During the summer of 2024, I was accepted into the San Diego Supercomputer Center’s (SDSC) Research Experience for High School Students’ (REHS) summer internship program at UCSD. My job was to review and debug the Jupyter notebooks that train new Expanse Supercomputer users.
          </p>
        </div>
        <h2>Clubs</h2>
        <div className="esportsClub">
          <h3>High School eSports Team</h3>
          <p>
            I was part of Valley Center High School's eSports Team for four years, and I was president for three years. We played <a href="https://www.rocketleague.com/">Rocket League</a> and <a href="https://www.smashbros.com/en_GB/index.html">Super Smash Bros Ultimate</a>
          </p>
        </div>
      </div>
      <BottomInfo
        resume_link="/resume.pdf"
        github_profile_link="https://github.com/Git-Balance"
        linkedin_link="https://www.linkedin.com/in/davidbond001/"
      />
    </div>
  );
}


// todo [x]: design an outline for the website
// todo [x]: Explain the notes.md file
// todo [x]: write a read me
// todo [x]: pick projects
// todo [x]: on paper, sketch outline of website
// todo [x]: change style.module.scss to style.scss
