// Catálogo separado da interface: a UI só importa estes dados.

// Valor usado pelo filtro para mostrar o catálogo inteiro
export const GENERO_TODOS = "Todos";

export const genres = [
  "Ficção científica",
  "Romance",
  "Fantasia",
  "História",
  "Tecnologia",
  "Poesia",
];

export const books = [
  { id: 1, title: "Duna", author: "Frank Herbert", genre: "Ficção científica", pages: 688, available: true },
  { id: 2, title: "Neuromancer", author: "William Gibson", genre: "Ficção científica", pages: 320, available: false },
  { id: 3, title: "Dom Casmurro", author: "Machado de Assis", genre: "Romance", pages: 256, available: true },
  { id: 4, title: "Capitães da Areia", author: "Jorge Amado", genre: "Romance", pages: 280, available: true },
  { id: 5, title: "O Hobbit", author: "J. R. R. Tolkien", genre: "Fantasia", pages: 336, available: true },
  { id: 6, title: "O Nome do Vento", author: "Patrick Rothfuss", genre: "Fantasia", pages: 656, available: false },
  { id: 7, title: "Sapiens", author: "Yuval Noah Harari", genre: "História", pages: 464, available: true },
  { id: 8, title: "Brasil: Uma Biografia", author: "Lilia Schwarcz e Heloisa Starling", genre: "História", pages: 816, available: true },
  { id: 9, title: "Código Limpo", author: "Robert C. Martin", genre: "Tecnologia", pages: 464, available: true },
  { id: 10, title: "O Programador Pragmático", author: "Andrew Hunt e David Thomas", genre: "Tecnologia", pages: 352, available: false },
  { id: 11, title: "A Rosa do Povo", author: "Carlos Drummond de Andrade", genre: "Poesia", pages: 232, available: true },
  { id: 12, title: "Antologia Poética", author: "Vinicius de Moraes", genre: "Poesia", pages: 288, available: true },
];
