import { EmbedBuilder } from "discord.js";
import { EmbedParams } from "../interfaces/embed-params.interface";

export class EmbedMessage {

    generate({
        color,
        title,
        description,
        fields = [],
        thumbnail
    }: EmbedParams) {
        return new EmbedBuilder()
            .setColor(color)
            .setTitle(title)
            .setDescription(description)
            .addFields(fields)
            .setTimestamp()
            .setThumbnail(thumbnail);
    }

}