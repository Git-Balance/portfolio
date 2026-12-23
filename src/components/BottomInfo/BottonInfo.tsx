import Link from "next/link"
import "./BottomInfo.scss"

export default function BottomInfo({resume_link, github_profile_link, linkedin_link} : {
  resume_link: string,
  github_profile_link: string,
  linkedin_link: string
}) {
  return (
    <div className="bottomInfo">
      <a href={resume_link}>Resume</a>
      <a href={github_profile_link}>GitHub</a>
      <a href={linkedin_link}>LinkedIn</a>
    </div>
  )
}
