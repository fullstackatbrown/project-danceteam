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

export async function getPerformances() {
    const { objects } = await cosmic.objects
    .find({ type: "performances" })
    .props(["title", "slug", "metadata"])
    return objects;
}

export async function getPerformance(slug) {
    const { object } = await cosmic.objects
    .findOne({
        type: "performances",
        slug: slug,
    })
    .props(["id", "title", "slug", "metadata"])
    return object;
}

export async function getPhotos(performanceId) {
    const { objects } = await cosmic.objects
    .find({
        type: "gallery-photos",
        "metadata.performance": performanceId,
    })
    .props(["title", "slug", "metadata"])
    return objects;
}
