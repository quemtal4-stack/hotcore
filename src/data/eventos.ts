export type EventoIngresso = {
  id: string;
  titulo: string;
  municipio: string;
  descricao: string;
  abertura: Date;
  encerramento: Date;
  metaPrincipal: number;
  metaSecundaria: number;
  metaSuperada: number;
  metaMunicipio: number;
};

export const META_TOTAL_ANUAL = 25000;

export const EVENTOS_CITY_QUEST: EventoIngresso[] = [
  {
    id: "hot-dogueres-city-quest-2027-01",
    titulo: "Hot Dogueres City Quest",
    municipio: "1º município de Sergipe",
    descricao:
      "Primeira etapa da gincana urbana Hot Dogueres City Quest em Sergipe.",
    abertura: new Date(2027, 0, 25, 0, 0, 0),
    encerramento: new Date(2027, 2, 25, 23, 59, 59),
    metaPrincipal: 5000,
    metaSecundaria: 8000,
    metaSuperada: 10000,
    metaMunicipio: 5000,
  },
  {
    id: "hot-dogueres-city-quest-2027-02",
    titulo: "Hot Dogueres City Quest",
    municipio: "2º município de Sergipe",
    descricao:
      "Segunda etapa da gincana urbana Hot Dogueres City Quest em Sergipe.",
    abertura: new Date(2027, 2, 25, 0, 0, 0),
    encerramento: new Date(2027, 4, 28, 23, 59, 59),
    metaPrincipal: 5000,
    metaSecundaria: 8000,
    metaSuperada: 10000,
    metaMunicipio: 5000,
  },
  {
    id: "hot-dogueres-city-quest-2027-03",
    titulo: "Hot Dogueres City Quest",
    municipio: "3º município de Sergipe",
    descricao:
      "Terceira etapa da gincana urbana Hot Dogueres City Quest em Sergipe.",
    abertura: new Date(2027, 4, 28, 0, 0, 0),
    encerramento: new Date(2027, 6, 30, 23, 59, 59),
    metaPrincipal: 5000,
    metaSecundaria: 8000,
    metaSuperada: 10000,
    metaMunicipio: 5000,
  },
  {
    id: "hot-dogueres-city-quest-2027-04",
    titulo: "Hot Dogueres City Quest",
    municipio: "4º município de Sergipe",
    descricao:
      "Quarta etapa da gincana urbana Hot Dogueres City Quest em Sergipe.",
    abertura: new Date(2027, 6, 30, 0, 0, 0),
    encerramento: new Date(2027, 9, 1, 23, 59, 59),
    metaPrincipal: 5000,
    metaSecundaria: 8000,
    metaSuperada: 10000,
    metaMunicipio: 5000,
  },
  {
    id: "hot-dogueres-city-quest-2027-05",
    titulo: "Hot Dogueres City Quest",
    municipio: "5º município de Sergipe",
    descricao:
      "Quinta etapa da gincana urbana Hot Dogueres City Quest em Sergipe.",
    abertura: new Date(2027, 9, 1, 0, 0, 0),
    encerramento: new Date(2027, 10, 30, 23, 59, 59),
    metaPrincipal: 5000,
    metaSecundaria: 8000,
    metaSuperada: 10000,
    metaMunicipio: 5000,
  },
];
