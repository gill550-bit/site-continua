import instagramPost1 from "@/assets/instagram-01-fornecedores.webp";
import instagramPost2 from "@/assets/instagram-02-infiltracao.webp";
import instagramPost3 from "@/assets/instagram-03-checkup.webp";

const INSTAGRAM_URL = "https://www.instagram.com/continua.manutencao/";

export function InstagramFeed() {
  const posts = [
    { image: instagramPost1, alt: "Post sobre fornecedores", url: "https://www.instagram.com/p/DeZgZdAjb1H/" },
    { image: instagramPost2, alt: "Post sobre infiltração", url: "https://www.instagram.com/p/Deep9rwCU4D/" },
    { image: instagramPost3, alt: "Post sobre check-up", url: "https://www.instagram.com/p/DfH2ql2jWFo/" },
  ];

  return (
    <div className="instagram-feed">
      <div className="feed-grid">
        {posts.map((post, idx) => (
          <a
            key={idx}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="feed-post"
            aria-label={`Ver post no Instagram: ${post.alt}`}
          >
            <img
              src={post.image}
              alt={post.alt}
              width={320}
              height={320}
              loading="lazy"
              decoding="async"
              className="feed-image"
            />
            <div className="feed-overlay">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.204-.012 3.584-.07 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z" />
              </svg>
            </div>
          </a>
        ))}
      </div>
      <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="feed-link">
        @continua.manutencao
      </a>
    </div>
  );
}
