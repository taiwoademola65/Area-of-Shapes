// Area of a Triangle = 1/2bh
function calculateTriangle() {
  let h = Number(triangleHeight.value);
  let b = Number(triangleBase.value);
  let areaOfTriangle = 0.5 * b * h
  Trianglearea.innerHTML = areaOfTriangle

}

// area of a square= L**4

function calculateSquare() {
  let l = Number(squareLength.value);
  let areaOfSquare = l ** 4
  Squarearea.innerHTML = areaOfSquare
}



//  area of a circle = pi r**2
function calculateCircle() {
  let r = Number(radius.value);
  let areaOfCircle = 22 / 7 * (r ** 2)
  Circlearea.innerHTML = areaOfCircle

}

// area of a Quadrilateral


// area of a Rhombus = r1r2/2
function calculateRhombus() {
  let r1 = Number(firstdiagonal.value);
  let r2 = Number(seconddiagonal.value);
  let areaOfRhombus = (r1 * r2) / 2
  Rhombusarea.innerHTML = areaOfRhombus

}

// area of a Trapezium = 1/2(a+b)h
function calculateTrapezium() {
  let a = Number(Trapeziumtop.value);
  let b = Number(Trapeziumbase.value);
  let h = Number(Trapeziumheight.value);
  let areaOfTrapezium = 1/2 * (a+b) * h
  Trapeziumarea.innerHTML = areaOfTrapezium
}



// area of a Parallelogram = bh
function calculateParallelogram() {
  let b = Number(base.value);
  let h = Number(height.value);
  let areaOfParalleleogram = b * h
  Parallelogramarea.innerHTML = areaOfParalleleogram
}

// the body mass index (BMI). = w/hh
function calculateBMI() {
  let w = Number(bodyweight.value);
  let h = Number(bodyheight.value);
  let areaOfBodyMassIndex = w / (h*h)
  BMIarea.innerHTML = areaOfBodyMassIndex
}
// let w = Number(prompt('Enter the body weight'))
// let h = Number(prompt('Enter the body height'))
// let bodyMassIndex = w / (h**2)
// console.log(bodyMassIndex)
