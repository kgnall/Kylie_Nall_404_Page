let astronaut;

let earth, moon, saturn, pinkplanet, wavy, glowstar;

let stars = [];
let glowStars = [];

let astroX, astroY;

let planets = [];

function preload() {
  astronaut = loadImage("astronaut.png");

  earth = loadImage("earth.png");
  moon = loadImage("moon.png");
  saturn = loadImage("saturn.png");
  pinkplanet = loadImage("pinkplanet.png");
  wavy = loadImage("wavy.png");
  glowstar = loadImage("glowstar.png");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  noCursor();

  astroX = width / 2;
  astroY = height / 2;

  // stars
  for (let i = 0; i < 200; i++) {
    stars.push({
      x: random(width),
      y: random(height),
      baseSize: random(1, 2),
      brightness: random(140, 220)
    });
  }

  // glow stars
  for (let i = 0; i < 25; i++) {
    glowStars.push({
      x: random(width),
      y: random(height),
      size: random(10, 20),
      phase: random(TWO_PI)
    });
  }

  // planets
  planets = [
    { img: earth, x: width * 0.2, y: height * 0.3, size: 100, phase: random(TWO_PI), rotation: 0, spin: 0 },
    { img: moon, x: width * 0.8, y: height * 0.2, size: 80, phase: random(TWO_PI), rotation: 0, spin: 0 },
    { img: saturn, x: width * 0.7, y: height * 0.7, size: 150, phase: random(TWO_PI), rotation: 0, spin: 0 },
    { img: pinkplanet, x: width * 0.3, y: height * 0.75, size: 200, phase: random(TWO_PI), rotation: 0, spin: 0 },
    { img: wavy, x: width * 0.5, y: height * 0.15, size: 140, phase: random(TWO_PI), rotation: 0, spin: 0 }
  ];
}

function draw() {
  // --- gradient background ---
  for (let y = 0; y < height; y++) {
    let inter = map(y, 0, height, 0, 1);
    let c = lerpColor(color(140, 80, 200), color(40, 10, 70), inter);
    stroke(c);
    line(0, y, width, y);
  }
  noStroke();

  // --- astronaut movement ---
  astroX = lerp(astroX, mouseX, 0.08);
  astroY = lerp(astroY, mouseY, 0.08);

  let floatOffset = sin(frameCount * 0.05) * 8;

  let displayX = astroX;
  let displayY = astroY + floatOffset;

  // --- stars ---
  for (let s of stars) {
    let d = dist(displayX, displayY, s.x, s.y);
    let glow = map(d, 220, 0, 0, 180);
    glow = constrain(glow, 0, 180);

    fill(255, s.brightness + glow * 0.5);
    ellipse(s.x, s.y, s.baseSize + glow * 0.015);
  }

  // --- glow stars ---
  for (let g of glowStars) {
    let twinkle = sin(frameCount * 0.05 + g.phase) * 0.5 + 0.5;

    tint(255, 100 + twinkle * 155);
    image(glowstar, g.x, g.y, g.size, g.size);
    noTint();
  }

  // --- planets (reveal system) ---
  for (let p of planets) {

    let d = dist(displayX, displayY, p.x, p.y);

    let alpha = map(d, 200, 0, 0, 255);
    alpha = constrain(alpha, 0, 255);

    let scaleFactor = map(d, 200, 0, 0.6, 1.2);
    scaleFactor = constrain(scaleFactor, 0.6, 1.2);

    let floatY = sin(frameCount * 0.02 + p.phase) * 10;

    p.spin *= 0.92;
    p.rotation += p.spin;

    push();
    translate(p.x, p.y + floatY);
    rotate(p.rotation);
    scale(scaleFactor);

    imageMode(CENTER);

    let aspect = p.img.width / p.img.height;
    let w = p.size;
    let h = p.size / aspect;

    tint(255, alpha);
    image(p.img, 0, 0, w, h);
    noTint();

    pop();
  }

  // --- 404 ---
  let dCenter = dist(displayX, displayY, width / 2, height / 2);

  if (dCenter < 180) {

    let alpha = map(dCenter, 180, 0, 0, 255);
    let scaleFactor = map(dCenter, 180, 0, 0.5, 1.2);
    scaleFactor = constrain(scaleFactor, 0.5, 1.2);

    let pulse = sin(frameCount * 0.04) * 0.5 + 0.5;

    push();
    translate(width / 2, height / 2);
    scale(scaleFactor);

    textAlign(CENTER, CENTER);

    // glow layers
    for (let i = 0; i < 6; i++) {
      fill(180, 120, 255, alpha * 0.07);
      textSize(120 + i * 4 + pulse * 8);
      text("404", 0, 0);
    }

    // main text
    fill(255, alpha);
    textSize(120);
    text("404", 0, 0);

    // subtext
    fill(255, alpha * 0.85);
    textSize(24);
    text("page not found", 0, 70);

    pop();
  }

  // --- astronaut ---
  push();
  translate(displayX, displayY);

  let angle = map(mouseX - astroX, -50, 50, -0.1, 0.1);
  rotate(angle);

  imageMode(CENTER);
  image(astronaut, 0, 0, 100, 100);

  pop();
}

// --- click interaction ---
function mousePressed() {
  for (let p of planets) {
    let d = dist(mouseX, mouseY, p.x, p.y);

    if (d < p.size / 2) {
      p.spin = random(0.1, 0.3);
    }
  }
}

// --- fullscreen resize ---
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}