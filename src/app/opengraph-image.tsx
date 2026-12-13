import { createOpenGraphImage } from "lib/createOpenGraphImage";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "lib/seo";

export const alt = "Williamsburg Med Spa: medical spa in Williamsburg, VA, with photos of Jenny Brady, first earrings and her treatment room";

export default async function Image() {
  return createOpenGraphImage({
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  });
}
