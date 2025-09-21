import { type LavalinkManagerContextOf, type NodeManagerContextOf, OnLavalinkManager, OnNodeManager } from '@necord/lavalink';
import { Injectable, Logger } from '@nestjs/common';
import { Client, TextChannel } from 'discord.js';
import { Context, type ContextOf, Once } from 'necord';
import { EmbedMessage } from './classes/embed-message.class';

@Injectable()
export class DiscordService {

    private readonly logger = new Logger(DiscordService.name);
    private readonly embedMessage = new EmbedMessage();

    constructor(
        private readonly client: Client
    ){}

    @Once('clientReady')
    public onReady(@Context() [client]: ContextOf<'clientReady'>) {
        this.logger.log(`Bot logged in as ${client.user.username}`);
    }

    @OnNodeManager('connect')
    public onConnect(@Context() [node]: NodeManagerContextOf<'connect'>) {
        this.logger.log(`Node: ${node.options.id} Connected`);
    }

    // When Reproductor se crea
    @OnLavalinkManager('playerCreate')
    public onPlayerCreate(@Context() [player]: LavalinkManagerContextOf<'playerCreate'>) {
        this.logger.log(`Player created at ${player.guildId}`);
    }

    // When empieza una nueva cancion
    @OnLavalinkManager('trackStart')
    public onTrackStart(@Context() [player, track]: LavalinkManagerContextOf<'trackStart'>) {
        this.logger.log(`Track start at ${player.textChannelId}`);
        const embed = this.embedMessage.generate({
            color: "DarkAqua",
            description: `[${track?.info.title}](${track?.info.uri})`,
            title: `🎵 Sonando ${track?.info.title}`,
            thumbnail: track?.info.artworkUrl ?? '',
        });
        (this.client.channels.cache.get(player.textChannelId!) as TextChannel).send({
            embeds: [embed]
        })
    }
}

