const form = document.querySelector("#form");
const list = document.querySelector("#list");

async function loadRecipes() {
  const res = await fetch("/api/recipes");
  const recipes = await res.json();
  list.innerHTML = "";

  for (const r of recipes) {
    const li = document.createElement("li");

    const title = document.createElement("h2");
    title.textContent = r.name;

    const text = document.createElement("p");
    text.textContent = `${r.ingredients} (${r.minutes} dəq)`;

    const btn = document.createElement("button");
    btn.textContent = "Sil";
    btn.onclick = async () => {
      await fetch(`/api/recipes/${r._id}`, { method: "DELETE" });
      loadRecipes();
    };

    li.append(title, text, btn);
    list.append(li);
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault(); // səhifə yenilənməsin

  await fetch("/api/recipes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: document.querySelector("#name").value,
      ingredients: document.querySelector("#ingredients").value,
      minutes: document.querySelector("#minutes").value
    })
  });

  form.reset();
  loadRecipes();
});

loadRecipes();