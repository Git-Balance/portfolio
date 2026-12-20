// import Image from "next/image";
// import "./style.module.scss"
import styles from "./style.module.scss";
// import CollegeEducation from "../components/CollegeEducation"
import CollegeEducation from "@components/CollegeEducation/CollegeEducation";
import TopInfo from "@components/TopInfo/TopInfo";
import Project from "@components/Project/Project";


export default function Home() {
  return (
    <div className={styles.rootDiv}>
      <TopInfo
        name="David Bond"
        photo_src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1738&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" // TODO: Add real photo
        technologies={["Python", "C", "Odin"]}>
        I am a UC Irvine sophmore studying computer science. I enjoy experimenting with game engines and graphics libraries like <a href="https://www.raylib.com/">Raylib</a> and <a href="https://godotengine.org/">Godot</a>.
      </TopInfo>
      <h2>Projects</h2>
      <Project
        name="Tiny Renderer"
        photo_src="https://raw.githubusercontent.com/Git-Balance/tiny-renderer-tutorial/refs/heads/main/log/lesson1_cleanwireframe.png"
        photo_alt="Image that shows a wireframe image of an enemy from Diablo 3, generated using renderer made from tutorial"
        github_link="https://github.com/Git-Balance/tiny-renderer-tutorial"
      >
        Using <a href="https://haqr.eu/tinyrenderer/">the TinyRenderer course by Dmitry V. Sokolov</a>, I wrote renderer that turns <a href="https://en.wikipedia.org/wiki/Wavefront_.obj_file">wavefront .obj files</a> into a 2d image of a model. The course used C++ and a library that can create and edit <a href="https://en.wikipedia.org/wiki/Wavefront_.obj_file">TGA files</a>, while everything else (drawing lines, loading files, etc.) was written from scratch.
      </Project>
    </div>
  );
}


// todo [x]: design an outline for the website
// todo [ ]: Explain the notes.md file
// todo [x]: write a read me
// todo [ ]: pick projects
// todo [ ]: on paper, sketch outline of website
