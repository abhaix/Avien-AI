import Link from "next/link";
import { TitleSm } from "./Title";
import { HiOutlineArrowRight } from "react-icons/hi";

export const Card = ({ data, caption, show, path }) => {
  return (
    <div className="card">
      <div className="card-img">
        <img src={data.cover} alt={data.title} />
      </div>
      <div className="card-details">
        {data.link ? (
          <a href={data.link} target="_blank" rel="noreferrer" className="title-link">
            <TitleSm title={data.title} />
          </a>
        ) : path ? (
          <Link href={path} className="title-link">
            <TitleSm title={data.title} />
          </Link>
        ) : (
          <TitleSm title={data.title} />
        )}

        {caption && path && (
          <Link href={path}>
            {caption} <HiOutlineArrowRight className="link-icon" />
          </Link>
        )}

        <div className="flex">
          <span>{data.category || data.catgeory}</span>
          {data.date && <span> / {data.date}</span>}
        </div>

        {show && data.desc && Array.isArray(data.desc) && (
          <ul>
            {data.desc.map((text, i) => (
              <li key={i}>- {text.text}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
