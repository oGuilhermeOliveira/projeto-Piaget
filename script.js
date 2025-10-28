const API_KEY = "58bf37339d7c6b0dc6c366184c72cd03";

async function getSimilarArtists() {
  const artistName = document.getElementById("artistInput").value.trim();
  const resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = "Carregando...";

  if (!artistName) {
    resultsDiv.innerHTML = "Digite o nome de uma banda 😉";
    return;
  }

  try {
    const response = await fetch(
      `https://ws.audioscrobbler.com/2.0/?method=artist.getsimilar&artist=${encodeURIComponent(
        artistName
      )}&api_key=${API_KEY}&format=json`
    );
    const data = await response.json();

    if (!data.similarartists?.artist?.length) {
      resultsDiv.innerHTML = "Nenhum artista encontrado 😢";
      return;
    }

    resultsDiv.innerHTML = "";

    data.similarartists.artist.slice(0, 10).forEach((artist) => {
      // pega a primeira imagem válida
      const image =
        artist.image.find((img) => img["#text"])?.["#text"] ||
        "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/No-Image-Placeholder.svg/512px-No-Image-Placeholder.svg.png";

      const card = document.createElement("div");
      card.classList.add("card");
      card.innerHTML = `
        <img src="${image}" alt="${artist.name}">
        <p>${artist.name}</p>
        <a href="${artist.url}" target="_blank">Ver no Last.fm</a>
      `;
      resultsDiv.appendChild(card);
    });
  } catch (error) {
    console.error(error);
    resultsDiv.innerHTML = "Erro ao buscar artistas 😬";
  }
}
