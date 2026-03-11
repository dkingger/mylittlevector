const SVG_NS = "http://www.w3.org/2000/svg";

const form = document.getElementById("shape-form");
const shapeType = document.getElementById("shape-type");
const canvas = document.getElementById("canvas");
const clearButton = document.getElementById("clear-canvas");

const shapeFieldGroups = {
  rectangle: document.getElementById("rectangle-fields"),
  triangle: document.getElementById("triangle-fields"),
  circle: document.getElementById("circle-fields"),
};

function showFields() {
  const selected = shapeType.value;
  Object.entries(shapeFieldGroups).forEach(([shape, section]) => {
    section.classList.toggle("hidden", shape !== selected);
  });
}

function getCommonValues() {
  return {
    x: Number.parseFloat(document.getElementById("pos-x").value),
    y: Number.parseFloat(document.getElementById("pos-y").value),
    color: document.getElementById("shape-color").value,
  };
}

function addRectangle() {
  const { x, y, color } = getCommonValues();
  const width = Number.parseFloat(document.getElementById("rect-width").value);
  const height = Number.parseFloat(document.getElementById("rect-height").value);

  if (width <= 0 || height <= 0) {
    return alert("Bredde og højde skal være større end 0 mm.");
  }

  const rect = document.createElementNS(SVG_NS, "rect");
  rect.setAttribute("x", x);
  rect.setAttribute("y", y);
  rect.setAttribute("width", width);
  rect.setAttribute("height", height);
  rect.setAttribute("fill", color);
  rect.setAttribute("fill-opacity", "0.25");
  rect.setAttribute("stroke", color);
  rect.setAttribute("stroke-width", "0.6");
  canvas.append(rect);
}

function addTriangle() {
  const { x, y, color } = getCommonValues();
  const base = Number.parseFloat(document.getElementById("tri-base").value);
  const height = Number.parseFloat(document.getElementById("tri-height").value);

  if (base <= 0 || height <= 0) {
    return alert("Grundlinje og højde skal være større end 0 mm.");
  }

  const p1 = `${x},${y}`;
  const p2 = `${x + base},${y}`;
  const p3 = `${x + base / 2},${y - height}`;

  const triangle = document.createElementNS(SVG_NS, "polygon");
  triangle.setAttribute("points", `${p1} ${p2} ${p3}`);
  triangle.setAttribute("fill", color);
  triangle.setAttribute("fill-opacity", "0.25");
  triangle.setAttribute("stroke", color);
  triangle.setAttribute("stroke-width", "0.6");
  canvas.append(triangle);
}

function addCircle() {
  const { x, y, color } = getCommonValues();
  const radius = Number.parseFloat(document.getElementById("circle-radius").value);

  if (radius <= 0) {
    return alert("Radius skal være større end 0 mm.");
  }

  const circle = document.createElementNS(SVG_NS, "circle");
  circle.setAttribute("cx", x);
  circle.setAttribute("cy", y);
  circle.setAttribute("r", radius);
  circle.setAttribute("fill", color);
  circle.setAttribute("fill-opacity", "0.25");
  circle.setAttribute("stroke", color);
  circle.setAttribute("stroke-width", "0.6");
  canvas.append(circle);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const { x, y } = getCommonValues();
  if (Number.isNaN(x) || Number.isNaN(y) || x < 0 || y < 0) {
    return alert("X- og Y-position skal være gyldige positive tal i mm.");
  }

  if (shapeType.value === "rectangle") {
    addRectangle();
  } else if (shapeType.value === "triangle") {
    addTriangle();
  } else {
    addCircle();
  }
});

clearButton.addEventListener("click", () => {
  canvas.replaceChildren();
});

shapeType.addEventListener("change", showFields);
showFields();
