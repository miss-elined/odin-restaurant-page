import "./styles.css";

export default function createHome() {
  let content = document.querySelector("#content");
  content.innerText = "";
  content.classList = "home";

  let h1 = document.createElement("h1");
  h1.innerText = "Welcome";
  content.appendChild(h1);

  let desc = document.createElement("div");
  desc.setAttribute("class", "desc");
  let p1 = document.createElement("p");
  let p2 = document.createElement("p");
  p1.innerText =
    "At Avocadocado, we serve fresh, flavorful dishes in a warm and inviting setting. Located in Neverwhere Town, our menu combines quality ingredients with thoughtful preparation to create a memorable dining experience.";
  p2.innerText =
    "Whether you’re stopping by for a quick bite or a relaxed meal, we look forward to welcoming you.";
  content.appendChild(desc);
  desc.appendChild(p1);
  desc.appendChild(p2);
}
