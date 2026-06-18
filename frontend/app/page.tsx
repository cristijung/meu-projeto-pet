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

  // Buscar pets do backend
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

  // Enviar novo pet para o backend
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
        fetchPets(); // Atualiza a lista
      }
    } catch (error) {
      console.error('Erro ao fazer check-in:', error);
    }
  };

  // Remover pet (Check-out)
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

        {/* Formulário de Cadastro */}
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

        {/* Lista de Pets */}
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