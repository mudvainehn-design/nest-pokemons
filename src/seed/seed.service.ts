import { Injectable } from '@nestjs/common';

import { PokeResponse } from './interfaces/poke-response.interface';
import { PokemonService } from 'src/pokemon/pokemon.service';
import { AxiosAdapter } from 'src/common/adapters/axios.adapter';


@Injectable()
export class SeedService {


  constructor(
      private readonly pokemonService: PokemonService,
      private readonly http: AxiosAdapter,
  ) {}

//   async executeSeed() {
//     await this.pokemonService.deleteMany();

//     const { data } = await this.axios.get<PokeResponse>('https://pokeapi.co/api/v2/pokemon?limit=10');

//     const insertPromisesArray: Promise<any>[] = [];
 
//     data.results.forEach(async({ name, url }) => {
//       const segments = url.split('/');
//       const no:number = +segments[segments.length - 2];
//       console.log({ name, no });
//       //await this.pokemonService.create({ name, no });

//       insertPromisesArray.push( 
//         this.pokemonService.create({ name, no }) 
//       );
//     });
//     await Promise.all(insertPromisesArray);

//     return data.results;
//  }

  async executeSeed() {
    await this.pokemonService.deleteMany();

    const data = await this.http.get<PokeResponse>('https://pokeapi.co/api/v2/pokemon?limit=650');

    const pokemonToInsert: {name:string, no:number}[] = [];

    data.results.forEach(async({ name, url }) => {

      const segments = url.split('/');
      const no:number = +segments[segments.length - 2];
      //await this.pokemonService.create({ name, no });

      pokemonToInsert.push({ name, no }); 
      
    });
    await this.pokemonService.insertMany(pokemonToInsert);

    return data.results;
 }
}
