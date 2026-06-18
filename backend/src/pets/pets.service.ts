import { Injectable } from '@nestjs/common';
import { CreatePetDto } from './dto/create-pet.dto';
import { Pet } from './entities/pet.entity';

@Injectable()
export class PetsService {
  // "Banco de Dados" temporário
  private pets: Pet[] = [
    { id: '1', name: 'Seth', breed: 'Felino', ownerName: 'Maria' },
    { id: '2', name: 'Pitty', breed: 'Canino', ownerName: 'Cris' },
  ];

  create(createPetDto: CreatePetDto) {
    const newPet: Pet = {
      id: Math.random().toString(36).substr(2, 9), // ID aleatório simples
      ...createPetDto,
    };
    this.pets.push(newPet);
    return newPet;
  }

  findAll() {
    return this.pets;
  }

  remove(id: string) {
    this.pets = this.pets.filter((pet) => pet.id !== id);
    return { deleted: true };
  }
}
