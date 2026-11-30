import {
  AUTHOR_JOB_TITLE,
  AUTHOR_SKILLS,
  AUTHOR_SUMMARY,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
} from "../consts";

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/** Schema.org Person describing the site owner. */
export function personSchema(imageUrl?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    jobTitle: AUTHOR_JOB_TITLE,
    description: AUTHOR_SUMMARY,
    ...(imageUrl ? { image: imageUrl } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Calgary",
      addressRegion: "AB",
      addressCountry: "CA",
    },
    knowsAbout: AUTHOR_SKILLS,
    sameAs: Object.values(SOCIAL_LINKS),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    inLanguage: "en-CA",
    author: { "@id": PERSON_ID },
  };
}

export function profilePageSchema(pageUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: pageUrl,
    mainEntity: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
  };
}

export function blogPostingSchema(post: {
  url: string;
  title: string;
  description: string;
  pubDate: Date;
  updatedDate?: Date;
  image?: string;
  tags?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: post.url,
    url: post.url,
    headline: post.title,
    description: post.description,
    datePublished: post.pubDate.toISOString(),
    dateModified: (post.updatedDate ?? post.pubDate).toISOString(),
    author: { "@type": "Person", "@id": PERSON_ID, name: SITE_NAME, url: `${SITE_URL}/` },
    publisher: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
    ...(post.image ? { image: post.image } : {}),
    ...(post.tags?.length ? { keywords: post.tags.join(", ") } : {}),
    inLanguage: "en-CA",
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
