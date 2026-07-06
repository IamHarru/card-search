const users = [
  {
    name: "Monkey D. LUFFY",
    pic: "https://i.pinimg.com/1200x/d9/21/60/d92160da86a546289978a4d589e434bf.jpg",
    bio: "Aiming to become the Pirate King by finding the legendary treasure One Piece."
  },
  {
    name: "portagas D. ACE",
    pic: "https://i.pinimg.com/736x/ed/d0/d8/edd0d833b39f96634c3ead9a325657bb.jpg",
    bio: "He is known for his powerful abilities, including the Mera Mera no Mi."
  },
  {
    name: "Gol D. Roger",
    pic: "https://i.pinimg.com/1200x/26/83/63/268363633dd1eaa60301ae7f61578151.jpg",
    bio: "A legendary pirate and the captain of the Roger Pirates."
  },
  {
    name: "White Beard",
    pic: "https://i.pinimg.com/736x/bb/61/35/bb6135662c9d03d3fc83a19413e48068.jpg",
    bio: "One of the Four Emperors ruling the New World."
  },
  {
    name: "Roronoa Zoro",
    pic: "https://i.pinimg.com/736x/b2/13/6e/b2136e184c338ffd536152ae8f250bdd.jpg",
    bio: "Master swordsman and the right hand of the Straw Hat Pirates."
  },
  {
    name: "Sanji",
    pic: "https://i.pinimg.com/1200x/5f/95/f1/5f95f19828109b260f8d0fbb6aa42f21.jpg",
    bio: "Chef of the Straw Hat Pirates."
  },
  {
    name: "Nami",
    pic: "https://i.pinimg.com/736x/ba/88/83/ba88839da38cb57ed02943e17fb859d2.jpg",
    bio: "Navigator of the Straw Hat Pirates."
  }
];

const input = document.querySelector("input");
const container = document.querySelector(".parentcard");

const showUsers = (arr) => {
  container.innerHTML = arr
    .map(
      (user) => `
      <div class="card">
        <div class="profile">
          <img src="${user.pic}" alt="${user.name}">
        </div>
        <h3>${user.name}</h3>
        <p>${user.bio}</p>
      </div>
    `
    )
    .join("");
};

// Initial Render
showUsers(users);

// Search
input.addEventListener("input", () => {
  const search = input.value.toLowerCase().trim();

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().startsWith(search)
  );

  showUsers(filteredUsers);
});