const ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

export function getYouTubeId(url: string): string | null {
    let parsed: URL;
    try {
        parsed = new URL(url.trim());
    } catch {
        return null;
    }

    const host = parsed.hostname.replace(/^www\.|^m\./, "");
    let id: string | null = null;

    if (host === "youtu.be") {
        id = parsed.pathname.slice(1);
    } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
        if (parsed.pathname === "/watch") {
            id = parsed.searchParams.get("v");
        } else {
            const [section, value] = parsed.pathname.split("/").filter(Boolean);
            if (["shorts", "embed", "live"].includes(section)) id = value ?? null;
        }
    }

    return id && ID_PATTERN.test(id) ? id : null;
}

export function getEmbedUrl(id: string): string {
    return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`;
}

export function getThumbnailUrl(id: string, quality: "hqdefault" | "maxresdefault" = "hqdefault"): string {
    return `https://img.youtube.com/vi/${id}/${quality}.jpg`;
}