import Image from "next/image";
import Link from "next/link";
import { collectionPhoto } from "@/lib/collections";
import { getCategories } from "@/lib/data";

export default async function CollectionsSection() {
  const categories = await getCategories();

  return (
    <section className="collections-section">
      <div className="collections-section__header">
        <div>
          <div className="collections-section__eyebrow">Categories</div>
          <h2 className="collections-section__title">Shop by Collection</h2>
        </div>
        <Link href="/collections" className="collections-section__view-all">
          View All →
        </Link>
      </div>
      <div className="collections-section__grid">
        {categories.map((category) => {
          const photo = collectionPhoto(category.slug);
          return (
            <Link
              key={category.slug}
              href={`/collections/${category.slug}`}
              className="collection-tile"
            >
              {photo && (
                <div className="collection-tile__art">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 28vw, (min-width: 768px) 42vw, 84vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>
              )}
              <div className="collection-tile__body">
                <div className="collection-tile__count">
                  {category.productCount} model
                </div>
                <div className="collection-tile__name">{category.name}</div>
                <div className="collection-tile__subtitle">
                  {category.description}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
