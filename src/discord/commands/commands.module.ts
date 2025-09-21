import { Module } from '@nestjs/common';

import { PlayCommand } from './play/play.command';

@Module({
    providers: [
        PlayCommand
    ],
    exports: [
        PlayCommand
    ]
})
export class CommandsModule {}
