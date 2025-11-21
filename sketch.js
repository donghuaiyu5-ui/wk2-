function setup() {
  createCanvas(500,500);
  noLoop();
}

function draw() {
  background(220);
  let c1 = color(255, 150, 23);
  let c2 = color(0, 150, 200);
  
  for (let y = 0; y < height; y++) {
    let inter = map(y, 0, height, 0, 1);
    let c = lerpColor(c1, c2, inter);
    stroke(c);
    line(0, y, width, y);
  }
  
  
  let cx = width / 2;
  let cy = height * 0.8;
  
  noFill();
  strokeWeight(2);
  stroke(255,150);
  
  for(let r = 1; r <= 4; r++){
    ellipse(cx, cy, r * 130, r * 60);
  }
  
  
  drawSailboat(cx, cy - 40);
  
  function drawSailboat(x, y){
    push();
    translate(x, y);
    
    fill(139, 69, 19);
    noStroke();
    rectMode(CENTER);
    rect(0, 0, 350, 70, 5);
    
    stroke(80);
    strokeWeight(5);
    line(0, -250, 0, 0);
    
    noStroke();
    fill(255);
    triangle(5, -240, 5, -25, 100, -25);
    fill(230);
    triangle(-5, -240, -5, -25, -80, -25);
    
    pop();
  }
}