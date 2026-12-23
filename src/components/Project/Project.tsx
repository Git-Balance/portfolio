import { ReactNode } from "react"
import "./Project.scss"

export default function Project({children, name, photo_src, photo_alt, github_link} : {
  children: ReactNode,
  name: string,
  photo_src: string,
  photo_alt: string,
  github_link: string
}) {
  return (
    <div className="project">
      <div className="projectImage">
        <img src={photo_src} alt={photo_alt} />
      </div>
      <div className="projectText">
        <h3>{name}</h3>
        <p>{children}</p>
        <a href={github_link}>
          <img src="/portfolio/GitHub_Invertocat_Black.svg" width="20px"/>
        </a>
      </div>
    </div>
  )
}

