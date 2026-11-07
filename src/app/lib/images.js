import "server-only";
import { cosmic } from "./cosmic";

export async function getImage(slug) {
    const { object } = await cosmic.objects
    .findOne({
        type: "gallery-photos",
        slug: slug,
    })
    .props(["title", "slug", "metadata"])
    return object;
}