import "./styles.css";
import aboutImage from "./7.jpg";

export default function createAbout() {
  let content = document.querySelector("#content");
  content.innerText = "";
  content.classList = "";
  content.classList = "about";

  let h1 = document.createElement("h1");
  h1.innerText = "Behind the counter";
  content.appendChild(h1);

  let p = document.createElement("p");
  p.innerText =
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, officiis natus? Cumque modi nostrum excepturi aspernatur praesentium esse natus reprehenderit asperiores, magnam eaque doloremque ipsum assumenda facere quae obcaecati dolore dicta, ipsa eos fugit quia nemo dolorem doloribus vel. Sint, itaque? Dolore maxime aliquam similique officia tenetur ab ipsa consectetur.";
  content.appendChild(p);

  let img = new Image();
  img.src = aboutImage;
  content.appendChild(img);
}
