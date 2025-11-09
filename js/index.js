const links = [
  {
    title: "Início",
    href: "index.html",
    img_url: "../imgs/house.svg",
  },
  {
    title: "Atividade",
    href: "atividade.html",
    img_url: "../imgs/activity.svg",
  },
  {
    title: "Ajuda",
    href: "ajuda.html",
    img_url: "../imgs/message-circle.svg",
  },
  {
    title: "Conta",
    href: "conta.html",
    img_url: "../imgs/user.svg",
  },
];

const path = window.location.pathname.split("/")[2];

const nav = document.getElementById("nav-bar");

const ul = document.createElement("ul");

for (const link of links) {
  const li = document.createElement("li");

  const a = document.createElement("a");
  a.href = link.href;

  const img = document.createElement("img");
  img.src = link.img_url;
  img.alt = link.title;

  const span = document.createElement("span");
  span.textContent = link.title;

  if (path === link.href) {
    a.classList.add("active");
    a.classList.remove("inactive");
  } else {
    a.classList.remove("active");
    a.classList.add("inactive");
  }

  a.appendChild(img);
  a.appendChild(span);
  li.appendChild(a);
  ul.appendChild(li);
}

nav.appendChild(ul);
