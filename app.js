document.getElementById("fb").href = FACEBOOK;
document.getElementById("ig").href = INSTAGRAM;
document.getElementById("empty").hidden = ARTWORKS.length > 0;

for (const art of ARTWORKS) {
  const link = document.createElement("a");
  link.href = "" + art.file;
  link.target = "_blank";

  const img = document.createElement("img");
  img.src = link.href;
  img.alt = art.title || "عمل فني لرشا الأغا";
  img.loading = "lazy";

  const caption = document.createElement("figcaption");
  caption.textContent = art.title;

  const card = document.createElement("figure");
  link.append(img);
  card.append(link);
  if (art.title) card.append(caption);
  document.getElementById("gallery").append(card);
}
