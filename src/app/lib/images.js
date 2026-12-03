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
    .props(["id", "title", "slug", "metadata"])
    return objects;
}

export async function getPhotoCount(performanceId) {
    try {
        const { total } = await cosmic.objects
        .find({
            type: "gallery-photos",
            "metadata.performance": performanceId,
        })
        .props(["id"])
        .limit(1)
        return total;
    } catch {
        // Cosmic answers a query with no matches with a 404
        return 0;
    }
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
    .sort("created_at")
    return objects;
}
