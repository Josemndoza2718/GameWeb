export interface RawgResponse<T> {
    count: number;
    next: string | null;
    previous: string | null;
    results: T[];
}

export interface PlatformInfo {
    platform: {
        id: number;
        name: string;
        slug: string;
    };
}

export interface Genre {
    id: number;
    name: string;
    slug: string;
}

export interface EsrbRating {
    id: number;
    name: string;
    slug: string;
}

export interface GameTag {
    id: number;
    name: string;
    slug: string;
}

export interface Game {
    id: number;
    slug: string;
    name: string;
    released: string;
    background_image: string;
    rating: number;
    ratings_count: number;
    metacritic?: number;
    playtime?: number;
    platforms?: PlatformInfo[];
    genres?: Genre[];
    esrb_rating?: EsrbRating | null;
    tags?: GameTag[];
}

export interface GameDetail extends Game {
    description_raw: string;
    website: string;
    metacritic: number;
    achievements_count?: number;
    developers: { id: number; name: string }[];
    publishers: { id: number; name: string }[];
}

export interface GameAchievement {
    id: number;
    name: string;
    description: string;
    image: string;
    percent: string;
}

export interface GameScreenshot {
    id: number;
    image: string;
    width: number;
    height: number;
}

export interface GameDeveloperMember {
    id: number;
    name: string;
    slug: string;
    image: string | null;
    image_background?: string | null;
    games_count: number;
    positions: { id: number; name: string; slug: string }[];
}

export interface GameMovie {
    id: number;
    name: string;
    preview: string;
    data: {
        '480': string;
        max: string;
    };
}
