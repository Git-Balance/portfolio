import { ReactNode } from "react"

export default function Project({children, name, photo_src, photo_alt, github_link} : {
  children: ReactNode,
  name: string,
  photo_src: string,
  photo_alt: string,
  github_link: string
}) {
  return (
    <div className="project">
      <img src={photo_src} alt={photo_alt} />
      <h3>{name}</h3>
      <p>{children}</p>
      <a href={github_link}></a>
    </div>
  )
}

