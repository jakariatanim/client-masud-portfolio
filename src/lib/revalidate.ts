import { revalidatePath, revalidateTag, updateTag } from "next/cache";

export function revalidatePublicSite(slug?: string) {
  try {
    updateTag("site-settings");
    updateTag("portfolio-data");
    revalidateTag("site-settings", "max");
    revalidateTag("portfolio-data", "max");
    revalidatePath("/");
    revalidatePath("/privacy");
    revalidatePath("/work/[slug]", "page");
    if (slug) revalidatePath(`/work/${slug}`);
  } catch {
    // Ignore when executed outside a Next.js request context (e.g., unit tests).
  }
}
