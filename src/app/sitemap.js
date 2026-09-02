import { siteConfig } from "@/lib/site-config";
import { products } from "@/data/products";
import { resources } from "@/data/resources";

export default function sitemap() {
  const staticRoutes = [
    "",
    "/about",
    "/products",
    "/applications",
    "/industries",
    "/infrastructure",
    "/resources",
    "/contact",
  ].map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));

  const productRoutes = products.map((product) => ({
    url: `${siteConfig.url}/products/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const resourceRoutes = resources.map((article) => ({
    url: `${siteConfig.url}/resources/${article.slug}`,
    lastModified: new Date(article.updatedDate),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...productRoutes, ...resourceRoutes];
}
