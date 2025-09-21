import type { APIEmbedField, ColorResolvable } from "discord.js";

export interface EmbedParams {
    color: ColorResolvable;
    title: string | null;
    description: string | null;
    fields?: APIEmbedField[];
    thumbnail: string | null;
}