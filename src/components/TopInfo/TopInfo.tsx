export default function TopInfo({name, about, photo_src, technologies} : {
  name: string,
  about: string,
  photo_src: string,
  technologies: string[]
}) {
  console.log(typeof(technologies))
  return (
    <div className="topInfo">
      <h1>{name}</h1>
      <p>{about}</p>
      <img src={photo_src} alt="Portrait of {name}" />
      <ul>
        {technologies.map((technology) => {
          return <li>{technology}</li>
        })}
      </ul>
    </div>
  )
}
