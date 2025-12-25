import Link from "next/link";

const ArticleCard = ({
  image,
  date,
  title,
  description,
  href = "/blog-details",
  dateLink = "/blog-grid",
  style = "",
}) => {
  return (
    <div className={`article-card ${style}`}>
      <div className="article-image">
        <Link legacyBehavior href={href}>
          <a className="article-card-img hover-img">
            <img src={image} alt={title} />
          </a>
        </Link>

        {date && (
          <div className="blog-date">
            <Link legacyBehavior href={dateLink}>
              <a>{date}</a>
            </Link>
          </div>
        )}
      </div>

      <div className={`article-card-content `}>
        <div className="tag">
          <ul>
            <li>
              <Link legacyBehavior href="/blog-grid">
                <a>Beauty</a>
              </Link>
            </li>
            <li>
              <Link legacyBehavior href="/blog-grid">
                <a>Makeup </a>
              </Link>
            </li>
            <li>
              <Link legacyBehavior href="/blog-grid">
                <a>Health</a>
              </Link>
            </li>
          </ul>
        </div>

        <h5>
          <Link legacyBehavior href={href}>
            <a className="hover-underline">{title}</a>
          </Link>
        </h5>

        <p>{description}</p>

        <Link legacyBehavior href={href}>
          <a>Read More</a>
        </Link>
      </div>
    </div>
  );
};

export default ArticleCard;
