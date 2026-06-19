# Meu Projeto Pet
Mono repo usando Next.js e Nest.js
---
Introdução Teórica e Arquitetura 
- Explicar o papel de cada um: Next.js é o cliente (o que o usuário vê e interage) e o NestJS é o servidor (quem guarda as regras de negócio e os dados).
Mostrar o fluxo da requisição: O componente React faz um fetch() para http://localhost:3000/pets, o NestJS processa e devolve um JSON.

---
##  O Servidor: Construindo a API com NestJS (40 min)
Por que o NestJS encanta: Mostrar como ele organiza o código usando Módulos, Controladores e Serviços (o padrão que grandes empresas usam).
###  Mão na massa:

1. Criar o recurso de pets: nest g resource pets --no-spec (gerar sem testes para não assustar os iniciantes).
2. Criar uma rota GET /pets para listar.
3. Criar uma rota POST /pets para adicionar.
4. Ponto Crítico: Lembrar de ativar o CORS no main.ts do NestJS (app.enableCors()), explicando brevemente o que é esse bloqueio de segurança do navegador.

---
## A Interface: Construindo o Frontend com Next.js (40 min)
O Ambiente: Criar a estrutura usando a pasta app na raiz (padrão App Router do Next.js).

### Mão na massa:
- Criar uma página limpa usando Tailwind CSS para estilizar os cards dos pets.
- Usar um Client Component ('use client') para demonstrar o uso de useEffect e useState ao buscar os dados da API do NestJS e gerenciar o estado do formulário de check-in.
- Fazer o disparo do formulário enviando os dados via fetch(..., { method: 'POST' }).

---
## Conexão e Teste Ponta a Ponta
Adicionar um pet no formulário do Next.js, ver a lista atualizar em tempo real e mostrar no terminal do NestJS o log da requisição chegando com sucesso.

---
# Começando ...
- Ver .gitignore
- Ver pet.controller

# 🛠️ Passo 1: Preparando a Raiz do Projeto (Monorepo)
O primeiro passo é criar a pasta principal que vai conter as duas aplicações e configurar os Workspaces.

1. Abra o terminal e crie a pasta do projeto:
```bash
mkdir monorepo-pets
cd monorepo-pets
```
2. Inicie um novo projeto Node.js criando o arquivo package.json na raiz:<br/>
`npm init -y`

3. Abra a pasta monorepo-pets no seu editor de código (VS Code) e altere o arquivo package.json da raiz para incluir os workspaces e a biblioteca concurrently (que permite rodar os dois servidores juntos).
- Deixe o package.json exatamente assim:
```bash
{
  "name": "monorepo-pets",
  "version": "1.0.0",
  "private": true,
  "workspaces": [
    "frontend",
    "backend"
  ],
  "scripts": {
    "dev:backend": "npm run start:dev --workspace=backend",
    "dev:frontend": "npm run dev --workspace=frontend",
    "dev": "concurrently \"npm:dev:backend\" \"npm:dev:frontend\""
  },
  "devDependencies": {
    "concurrently": "^8.2.2"
  }
}
```
4. No terminal, ainda na raiz do projeto, instale a dependência de desenvolvimento que adicionamos: <br/>
`npm install`

# 🖥️ Passo 2: Criando o Backend (NestJS)
Agora vamos gerar a API. Certifique-se de que você tem o CLI do NestJS instalado globalmente (npm i -g @nestjs/cli) ou utilize o npx.

1. Na raiz do projeto, execute o comando para criar a aplicação backend:<br/>
`npx @nestjs/cli new backend --skip-git`
<br/>
O NestJS vai perguntar qual gerenciador de pacotes usar. Escolha `npm`. O --skip-git evita que ele crie um repositório Git interno, já que usaremos um único Git na raiz depois.

2. Para manter a aula limpa, diga para os alunos entrarem na pasta backend e gerarem um recurso completo de CRUD para os Pets, removendo os arquivos de teste automatizados para não assustar quem está começando:<br/>
```bash
cd backend
npx @nestjs/cli generate resource pets --no-spec
```
<br/>
Escolha REST API e depois responda Y (Sim) para gerar os entrypoints de CRUD.

3. Ponto importante de conexão: Abra o arquivo `backend/src/main.ts` e ative o CORS. Sem isso, o Next.js não conseguirá consumir a API.

Modifique o main.ts para ficar assim:
```bash
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.enableCors(); 
  
  await app.listen(3001); 
  js (3000)
}
bootstrap();
```
# 💾 Passo 3: Criando a Lógica em Memória no NestJS
Para não perder tempo configurando banco de dados na primeira aula, vamos simular uma persistência de dados em um array na memória do servidor.

1. Abra o arquivo `backend/src/pets/entities/pet.entity.ts` e defina como é a estrutura de um Pet:
```bash
export class Pet {
  id: string;
  name: string;
  breed: string; 
  ownerName: string; 
}
```
2. Abra o arquivo backend/src/pets/dto/create-pet.dto.ts para validar o que chega no formulário:
```bash
export class CreatePetDto {
  name: string;
  breed: string;
  ownerName: string;
}
```
3. Agora, abra o arquivo backend/src/pets/pets.service.ts e substitua o código para gerenciar o array em memória:
```bash
import { Injectable } from '@nestjs/common';
import { CreatePetDto } from './dto/create-pet.dto';
import { Pet } from './entities/pet.entity';

@Injectable()
export class PetsService {  
  private pets: Pet[] = [
    { id: '1', name: 'Seth', breed: 'Felino', ownerName: 'Maria' },
    { id: '2', name: 'Pitty', breed: 'Canino', ownerName: 'Cris' }
  ];

  create(createPetDto: CreatePetDto) {
    const newPet: Pet = {
      id: Math.random().toString(36).substr(2, 9), 
      ...createPetDto,
    };
    this.pets.push(newPet);
    return newPet;
  }

  findAll() {
    return this.pets;
  }

  remove(id: string) {
    this.pets = this.pets.filter(pet => pet.id !== id);
    return { deleted: true };
  }
}
```

# 🎨 Passo 4: Criando o Frontend (Next.js)
Voltando para a raiz do projeto, vamos criar a interface do usuário.

1. Volte para a raiz e gere o projeto Next.js:
```bash
cd ..
npx create-next-app@latest frontend --git=false
```
2. Escolher as seguintes opções no terminal durante a instalação do Next.Js
- TypeScript? Yes
- ESLint? Yes
- Tailwind CSS? Yes
- src/ directory? No (para manter a pasta app na raiz)
- App Router? Yes
- Customize default import alias (@/*)? No

# 🌐 Passo 5: Conectando Tudo e Criando a Tela
Vamos criar a interface que lista e adiciona os pets.

1. Abra o arquivo frontend/app/page.tsx e substitua todo o conteúdo por este componente interativo (Client Component):
```bash
'use client';

import { useState, useEffect } from 'react';

interface Pet {
  id: string;
  name: string;
  breed: string;
  ownerName: string;
}

export default function Home() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [name, setName] = useState('');
  const [breed, setBreed] = useState('');
  const [ownerName, setOwnerName] = useState('');

  const API_URL = 'http://localhost:3001/pets';

  const fetchPets = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setPets(data);
    } catch (error) {
      console.error('Erro ao buscar pets:', error);
    }
  };

useEffect(() => {  
  const fetchPets = async () => {
    try {
      const response = await fetch('http://localhost:3001/pets');
      const data = await response.json();
      setPets(data);
    } catch (error) {
      console.error('Erro ao buscar pets:', error);
    }
  };

  void fetchPets();
}, []);

  const handleCheckIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !breed || !ownerName) return;

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, breed, ownerName }),
      });

      if (response.ok) {
        setName('');
        setBreed('');
        setOwnerName('');
        fetchPets(); 
      }
    } catch (error) {
      console.error('Erro ao fazer check-in:', error);
    }
  };

  const handleCheckOut = async (id: string) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      fetchPets();
    } catch (error) {
      console.error('Erro ao fazer check-out:', error);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 p-8 text-gray-800">
      <div className="max-w-4xl mx-auto space-y-8">
        
        <header className="text-center">
          <h1 className="text-4xl font-bold text-indigo-600">Pet Boarding Dashboard</h1>
          <p className="text-gray-500 mt-2">Controle de Hospedagem em Tempo Real</p>
        </header>

        <section className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Novo Check-in</h2>
          <form onSubmit={handleCheckIn} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Nome do Pet"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="p-2 border rounded focus:outline-indigo-500"
            />
            <input
              type="text"
              placeholder="Espécie/Raça"
              value={breed}
              onChange={(e) => setBreed(e.target.value)}
              className="p-2 border rounded focus:outline-indigo-500"
            />
            <input
              type="text"
              placeholder="Nome do Dono"
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value)}
              className="p-2 border rounded focus:outline-indigo-500"
            />
            <button
              type="submit"
              className="bg-indigo-600 text-white p-2 rounded hover:bg-indigo-700 transition"
            >
              Hospedar Pet 🐾
            </button>
          </form>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Pets Hospedados Atualmente ({pets.length})</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pets.map((pet) => (
              <div key={pet.id} className="bg-white p-5 rounded-lg shadow-sm border border-gray-100 flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-bold text-indigo-900">{pet.name}</h3>
                  <p className="text-sm text-gray-600">Raça: <span className="font-medium">{pet.breed}</span></p>
                  <p className="text-sm text-gray-500">Tutor: {pet.ownerName}</p>
                </div>
                <button
                  onClick={() => handleCheckOut(pet.id)}
                  className="bg-red-50 text-red-600 px-3 py-1.5 rounded-md hover:bg-red-100 transition text-sm font-medium"
                >
                  Check-out 🚪
                </button>
              </div>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
```

# 🚀 Passo 6: O Grande Teste (Rodando Tudo Junto)
Agora vem a mágica da automação que configuramos no package.json da raiz.

1. Certifique-se de estar na raiz do projeto (monorepo-pets):
2. Execute o comando unificado: `npm run dev`

<br/>
O concurrently vai abrir as duas aplicações ao mesmo tempo no seu terminal.
1. O NestJS estará rodando em https://localhost:3001 <br/>
2. O Next.js estará rodando em https://localhost:3000