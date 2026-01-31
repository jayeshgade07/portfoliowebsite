import "./projectcard.css";

function ProjectCard({ t, d, tech, live, git }) {
  return (
    <div className="pc">
      <h3 className="pc-t">{t}</h3>

      <p className="pc-d">{d}</p>

      <div className="pc-tech">
        {tech.map((x, i) => (
          <span key={i}>{x}</span>
        ))}
      </div>

      <div className="pc-btn">
        {live && (
          <a href={live} target="_blank" rel="noreferrer">
            Live
          </a>
        )}
        {git && (
          <a href={git} target="_blank" rel="noreferrer">
            Code
          </a>
        )}
      </div>
    </div>
  );
}

export default ProjectCard;
