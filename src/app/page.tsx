// import Image from "next/image";
// import "./style.module.scss"
import styles from "./style.module.scss";
// import CollegeEducation from "../components/CollegeEducation"
import CollegeEducation from "@components/CollegeEducation/CollegeEducation";
import TopInfo from "@components/TopInfo/TopInfo"


export default function Home() {
  return (
    <div className={styles.rootDiv}>
      <p>
        asdf
      </p>
      <TopInfo
        name="David Bond"
        about="asdf"
        photo_src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1738&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" // TODO: Add real photo
        technologies={["Python", "C", "Odin"]}
      />
    </div>
  );
}


// todo [x]: design an outline for the website
// todo [ ]: Explain the notes.md file
// todo [x]: write a read me
// todo [ ]: pick projects
// todo [ ]: on paper, sketch outline of website
