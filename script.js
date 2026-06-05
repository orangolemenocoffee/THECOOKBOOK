document.getElementById("recipeForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const category = document.getElementById("category").value;
  const description = document.getElementById("description").value.trim();
  const imageInput = document.getElementById("image");
  const status = document.getElementById("status");

  if (!title || !category || !description || imageInput.files.length === 0) {
    status.textContent = "Please fill all fields and select an image.";
    status.style.color = "red";
    return;
  }

  const reader = new FileReader();
  reader.onload = function () {
    const imageData = reader.result;
    const key = category.toLowerCase() + "_recipes";
    let recipes = JSON.parse(localStorage.getItem(key) || "[]");

    const newRecipe = {
      id: Date.now(),
      title,
      category,
      description,
      image: imageData
    };

    recipes.push(newRecipe);
    localStorage.setItem(key, JSON.stringify(recipes));

    status.style.color = "green";
    status.textContent = `${category} recipe added successfully! Redirecting...`;

    setTimeout(() => {
      window.location.href = `${category.toLowerCase()}.html`;
    }, 1200);
  };

  reader.readAsDataURL(imageInput.files[0]);
});