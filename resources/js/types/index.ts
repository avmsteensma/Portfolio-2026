export type * from './ui';

export type Tag = {
    id: number;
    name: string;
}

export type Project = {
    id: number;
    title: string;
    image: string;
    git_url: string;
    url: string|null;
    tags: Tag[];
}