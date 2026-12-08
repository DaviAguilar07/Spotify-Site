# 🎵 Brasil - Music

Interface web inspirada no Spotify, criada com **HTML, CSS e JavaScript puro**. O projeto reproduz o layout de uma plataforma de streaming com barra lateral, campo de busca, grades de artistas e álbuns populares e um banner promocional fixo no rodapé.

> Projeto de estudo focado em layout com Flexbox/Grid e manipulação do DOM.

---

## 📸 Preview

![Preview do projeto](img/preview_site.png)
---

## ✨ Funcionalidades

- **Barra lateral** com logo, biblioteca, cards de "Crie sua playlist" e "Seguir um podcast", links de rodapé e botão de idioma
- **Barra de busca** estilizada no topo da área principal
- **Artistas populares** e **Álbuns populares** renderizados dinamicamente via JavaScript a partir de arrays de dados
- **Banner promocional** fixo na parte inferior ("Testar o premium de graça")
- **Efeitos de hover** em botões e cards
- Tema escuro com a tipografia **Poppins**
- Ícones com **Font Awesome**

---

## 🛠️ Tecnologias utilizadas

| Tecnologia | Uso |
|---|---|
| HTML5 | Estrutura da página |
| CSS3 | Estilização, Flexbox e CSS Grid |
| JavaScript (ES6) | Criação dinâmica dos cards no DOM |
| [Font Awesome](https://fontawesome.com/) | Ícones |
| [Google Fonts](https://fonts.google.com/) | Fonte Poppins |

---

## 📁 Estrutura do projeto

```
brasil-music/
├── img/                # Imagens de artistas e capas de álbuns
├── index.html          # Estrutura da página
├── styles.css          # Estilos
├── scripts.js          # Lógica de renderização dos cards
└── README.md
```

---

## 🚀 Como executar

Não é necessário instalar nada.

1. Clone o repositório:
   ```bash
   git clone https://github.com/DaviAguilar07/Spotify-Site.git
   ```
2. Entre na pasta do projeto:
   ```bash
   cd Spotify-Site
   ```
3. Abra o arquivo `index.html` no navegador (ou use a extensão **Live Server** do VS Code).

> ⚠️ Os ícones do Font Awesome e a fonte Poppins são carregados por CDN, então é preciso estar conectado à internet.

---

## 🧩 Como funciona

Os artistas e álbuns ficam em dois arrays no `scripts.js` (`artistsData` e `albumsData`). Quando a página carrega (`DOMContentLoaded`), o script percorre cada array, cria um `div` para cada item, monta o HTML do card e insere o resultado nas grades `.artists-grid` e `.albums-grid`.

Para adicionar um novo artista ou álbum, basta incluir um objeto no array correspondente:

```javascript
// Artista
{ name: 'Nome do Artista', image: 'img/arquivo.png' }

// Álbum
{ name: 'Nome do Álbum', artist: 'Nome do Artista', image: 'img/capa.png' }
```

---

## 🔮 Melhorias futuras

- [ ] Fazer a barra de busca filtrar artistas e álbuns
- [ ] Adicionar um player de música funcional
- [ ] Tornar o layout responsivo para celulares
- [ ] Criar páginas de detalhes para artistas e álbuns
- [ ] Consumir dados de uma API de música

---

## 👨‍💻 Autor

**Davi Aguilar**
GitHub: [@DaviAguilar07](https://github.com/DaviAguilar07)

---

## 📄 Aviso

Este é um projeto **educacional**, sem fins comerciais. Spotify e demais marcas citadas pertencem aos seus respectivos proprietários.

