import FizuliSite from "@/components/FizuliSite";

export default function SitePage({ params }: { params: { slug: string[] } }) {
  return <FizuliSite slug={params.slug} />;
}
