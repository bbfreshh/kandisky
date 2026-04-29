let circles = [];

function setup() {
  createCanvas(600, 600);
  generateCircles();
  noLoop(); 
}

function draw() {
  let offsetX = map(mouseX, 0, width, -5, 5);
  let offsetY = map(mouseY, 0, height, -5, 5);
  
  background(240, 235, 220); 


  noStroke();
  fill(100, 150, 140, 150);
  quad(150, 0, 500, 0, 600, 500, 450, 600);
  
  fill(220, 200, 150, 150);
  quad(0, 450, 100, 600, 600, 150, 450, 0);

  push();
  translate(width / 2 + offsetX, height / 2 + offsetY);

  stroke(0);
  strokeWeight(12);
  noFill();
  ellipse(0, 0, 500, 500);

  strokeWeight(1.5);
  line(-250, -50, 230, 80);
  line(-150, -200, 180, 220);
  line(-200, 100, 200, -120);
  line(100, -220, 120, 200);

  noStroke();
  for (let c of circles) {
    fill(c.r, c.g, c.b, 180); 
    if (c.size > 40) {
      stroke(0, 100);
      strokeWeight(0.5);
    } else {
      noStroke();
    }
    ellipse(c.x, c.y, c.size);
  }
  pop();
  
  // Instructions
  fill(50);
  noStroke();
  textSize(12);
  text( "", 20, 580);
}

function mouseMoved() {
  redraw(); 
}

function mousePressed() {
  generateCircles(); 
  redraw();
}

function generateCircles() {
  circles = [];
  let clusterCount = 22;
  for (let i = 0; i < clusterCount; i++) {
    circles.push({
      x: random(-180, 180),
      y: random(-180, 180),
      size: random(10, 120),
      r: random(50, 255),
      g: random(50, 200),
      b: random(50, 200)
    });
  }
}