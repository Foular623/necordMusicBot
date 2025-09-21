import { NecordModule } from 'necord';
import { IntentsBitField } from 'discord.js';
import { Module } from '@nestjs/common';
import { NecordLavalinkModule } from '@necord/lavalink';

import { DiscordService } from './discord.service';
import { CommandsModule } from './commands/commands.module';

@Module({
    imports: [
        NecordModule.forRoot({
            token: process.env.TOKEN!,
            intents: [
                IntentsBitField.Flags.Guilds,
                IntentsBitField.Flags.GuildVoiceStates
            ],
            development: (process.env.DEVELOPMENT_GUILD_ID) ? [
                process.env.DEVELOPMENT_GUILD_ID
            ] : false
        }),
        NecordLavalinkModule.forRoot({
            nodes: [{
                authorization: process.env.LAVALINK_PASSWD!,
                host: process.env.LAVALINK_IP!,
                port: +process.env.LAVALINK_PORT!
            }]
        }),
        CommandsModule
    ],
    providers: [DiscordService]
})
export class DiscordModule {}
