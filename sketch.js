function setup() {
  createCanvas(1920, 1080);
}

function draw() {
    fill(0);
  for (let i = 20; i < width; i = i + 20) {
      line(i, 0, i, height); 
      line(0, i, width, i);
    for(let j = 20; j <height; j= j+20){
      ellipse(i, j, 10, 10);
    }
  }
}
