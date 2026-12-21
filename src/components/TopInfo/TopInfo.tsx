import { ReactNode } from "react"

import "./TopInfo.scss"

export default function TopInfo({children, name, photo_src, technologies} : {
  children: ReactNode,
  name: string,
  // about: string,
  photo_src: string,
  technologies: string[]
}) {
  return (
    <div className="topInfo">
      <h1>{name}</h1>
      <div className="aboutMe">{children}</div>
      <img src={photo_src} alt="Portrait of {name}" />
      <ul>
        {technologies.map((technology) => {
          return <li key={technology.toLowerCase()}>{technology}</li>
        })}
      </ul>
    </div>
  )
}
