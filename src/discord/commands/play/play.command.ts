import { GuildMember } from "discord.js";
import { Context, Options, SlashCommand, type SlashCommandContext } from "necord";
import { NecordLavalinkService, PlayerManagerService } from "@necord/lavalink";
import { Injectable, Logger, UseInterceptors } from "@nestjs/common";

import { SourceAutocompleteInterceptor } from "../../interceptor/source-autocomplete/source-autocomplete.interceptor";
import { QueryDto } from "../../dto/query.dto/query.dto";
import { EmbedMessage } from "../../classes/embed-message.class";

@Injectable()
export class PlayCommand {

    private readonly logger = new Logger(PlayCommand.name);
    private readonly embedMessage = new EmbedMessage();

    constructor(
        private readonly playerManager: PlayerManagerService,
        private readonly lavalinkService: NecordLavalinkService,
    ){}

    @UseInterceptors(SourceAutocompleteInterceptor)
    @SlashCommand({
        name: 'play',
        description: 'Play a song'
    })
    public async onPlay(
        @Context() [interaction]: SlashCommandContext,
        @Options() { query, source }: QueryDto
    ){
        try {
            const member = interaction.member as GuildMember;
            
            if (!member.voice.channel)
                throw new Error('Debes de estar en un canal de voz para añadir canciones!!')
            
            
            const player = this.playerManager.get(interaction.guild!.id) ??
            this.playerManager.create({
                ...this.lavalinkService.extractInfoForPlayer(interaction),
                selfDeaf: true,
                selfMute: false,
                volume: 100
            });

            await player.connect();

            const res = await player.search({
                query,
                source: source ?? 'youtube'
            }, interaction);

            await player.queue.add(res.tracks[0]);
            if(!player.playing) await player.play();

            
            const embed = this.embedMessage.generate({
                color: '#0099ff',
                title: '🎵 Añadido a la cola',
                description: `[${res.tracks[0].info.title}](${res.tracks[0].info.uri})`,
                thumbnail: res.tracks[0].info.artworkUrl ?? '',
                fields: [
                    { name: 'Solicitado por', value: interaction.user.displayName, inline: true}
                ]
            })

            return interaction.reply({
                embeds: [embed]
            });
        } catch (error) {
            
            this.logger.error(error.message)
            return interaction.reply({
                content: error.message ?? `Error en la peticion`
            });
        }
        
    }

}
