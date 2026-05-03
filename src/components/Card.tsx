import { dados } from "../data/data";

export const Card = () => {
  const cards = dados;
  return cards.map((item) => (
    <a href={item.link} className="projects-grid" target="_black">
      <div className="project-card">
        <div>
          <h4>{item.title}</h4>
          <p>{item.body}</p>
          <div className="stack">{item.stack}</div>
        </div>
      </div>
    </a>
  ));
};
