async function findRoute() {
  const start = document.getElementById("start").value.trim().toUpperCase();
  const end = document.getElementById("end").value.trim().toUpperCase();

  const res = await fetch(`http://localhost:5000/route?start=${start}&end=${end}`);
  const data = await res.json();

  console.log(data); // 🔥 check this

  if (Array.isArray(data.path)) {
    document.getElementById("output").innerText =
      "Path: " + data.path.join(" → ");
  } else {
    document.getElementById("output").innerText =
      "Path: " + data.path;
  }
}