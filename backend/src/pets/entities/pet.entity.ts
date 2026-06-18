export class Pet {
  id!: string;
  name!: string;
  breed!: string;
  ownerName!: string;
}

// usando o operador '!' para dizer para o Ts
// q em seguida estas propriedades vão receber um valor
// isso acontece pq no Tsconfig temos: "strictPropertyInitialization": true,
// é a melhor prática
