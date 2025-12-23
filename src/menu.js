import "./styles.css";
import menu1 from "./_2.jpg";
import menu2 from "./_3.jpg";
import menu3 from "./_4.jpg";
import menu4 from "./_5.jpg";

export default function createMenu() {
  let content = document.querySelector("#content");
  content.innerText = "";
  content.classList = "";
  content.classList = "menu";

  let cards = [
    {
      title: "Meal one",
      desc: "Dignissimos rem ab quis, blanditiis ipsam vero, quod repellat provident asperiores corrupti deleniti quasi, eius quos",
      price: "$7",
      img: menu2,
    },
    {
      title: "Meal two",
      desc: "Laudantium, omnis! Commodi nostrum, consequuntur pariatur provident esse similique molestias. Aut, magni! Architecto ex mollitia explicabo",
      price: "$12",
      img: menu3,
    },
    {
      title: "Meal three",
      desc: "Iure unde veniam quaerat mollitia suscipit, ipsa officiis ab qui magnam labore optio quis hic quisquam. Sit dolorem rerum aut deleniti omnis earum impedit dolores vel",
      price: "$5.5",
      img: menu1,
    },
    {
      title: "Meal four",
      desc: "Ipsa unde vitae molestiae esse voluptatibus ratione!",
      price: "$9",
      img: menu4,
    },
  ];

  let h1 = document.createElement("h1");
  h1.innerText = "Enjoy our meals";
  content.appendChild(h1);

  let menuContainer = document.createElement("div");
  menuContainer.setAttribute("class", "menu-container");
  content.appendChild(menuContainer);

  cards.forEach(({ title, desc, price, img }) => {
    let card = document.createElement("div");
    card.className = "menu-card";

    let image = new Image();
    image.src = img;
    card.appendChild(image);

    let textArea = document.createElement("div");
    card.appendChild(textArea);

    let h2 = document.createElement("h2");
    h2.innerText = title;
    textArea.appendChild(h2);

    let text = document.createElement("p");
    text.innerText = desc;
    textArea.appendChild(text);

    let pr = document.createElement("span");
    pr.innerText = price;
    textArea.appendChild(pr);

    menuContainer.appendChild(card);
  });
}
