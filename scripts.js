document.addEventListener('DOMContentLoaded', () => {
const artistsData = [
  { name: 'Guns N Roses', image: 'img/01-cantor-rock.png' },
  { name: 'Taylor Swift', image: 'img/02-cantor-pop.png' },
  { name: 'David Guetta', image: 'img/09-cantor-eletronico.png' },
  { name: 'Miles Davis', image: 'img/10-cantora-jazz.png'},
  { name: '50 Cent', image: 'img/03-artista-hiphop.png' },
  { name: 'Bon Iver', image: 'img/07-cantora-indie.png' }
];

const albumsData = [
  { name: 'The Dark Side of the Moon', artist: 'Pink Floyd', image: 'img/01-rock-vinyl.png' },
  { name: 'Future Nostalgia', artist: 'Dua Lipa', image: 'img/02-pop-cover.png' },
  { name: 'Discovery', artist: 'Daft Punk', image: 'img/03-electronic-neon.png' },
  { name: 'Kind of Blue', artist: 'Miles Davis', image: 'img/04-jazz-classic.png' },
  { name: 'To Pimp a Butterfly', artist: 'Kendrick Lamar', image: 'img/05-hiphop-cover.png' },
  { name: 'For Emma, Forever Ago', artist: 'Bon Iver', image: 'img/06-indie-folk.png' }
];


const artistsGrid =  document.querySelector('.artists-grid');
const albumsGrid =  document.querySelector('.albums-grid');

    artistsData.forEach(artist => {
        const artistCard = document.createElement('div'); //Cria uma div
        artistCard.classList.add('artist-card'); //Cria uma classe para essa div

        artistCard.innerHTML = `
            <img src="${artist.image}" alt= "imagem do ${artist.name}">
            <h3>${artist.name}</h3>
            <p>artista</p>
        `; //Realiza o html de todos os artistas no DOM (ainda não insere)

        artistsGrid.appendChild(artistCard); //Insere no DOM
       }) 


    albumsData.forEach(album => {
    const albumCard = document.createElement('div'); // Cria uma div
    albumCard.classList.add('album-card'); //Cria uma classe para essa div

    albumCard.innerHTML = `
        <img src="${album.image}" alt="capa do álbum ${album.name}">
        <h3>${album.name}</h3>
        <p>${album.artist}</p>
    `;//Realiza o html de todos os artistas no DOM (ainda não insere)

    albumsGrid.appendChild(albumCard); //Insere no DOM
    });

})
