import { Injectable } from '@nestjs/common';
import { AutocompleteInteraction } from 'discord.js';
import { DefaultSources } from 'lavalink-client';
import { AutocompleteInterceptor } from 'necord';


@Injectable()
export class SourceAutocompleteInterceptor extends AutocompleteInterceptor {

  transformOptions(interaction: AutocompleteInteraction): void | Promise<void> {
    const focused = interaction.options.getFocused(true);
    let choices: string[] = [];

    if (focused.name === 'source') {
      choices = [DefaultSources.soundcloud, DefaultSources.youtube]
    }

    return interaction.respond(
      choices
        .filter((choices) => choices.startsWith(focused.value.toString()))
        .map((choice) => ({ name: choice , value: choice }))
    )
  }

}
