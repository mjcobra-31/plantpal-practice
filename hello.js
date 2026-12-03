console.log("PlantPal is growing!");

const plants = ["Monstera", "Snake Plant", "Pothos"];

plants.forEach((plant, index) => {
    console.log(`${index + 1}. ${plant}`);
});


// Aloe Vera has exactly 30 moisture, so it does not need water because the condition is below 30.
const readings = [
    { name: "Monstera", moisture: 22 },
    { name: "Snake Plant", moisture: 15 },
    { name: "Pothos", moisture: 64 },
    { name: "Peace Lily", moisture: 18 },
    { name: "Aloe Vera", moisture: 30 },
    { name: "Spider Plant", moisture: 25 },
];

// Changed > to < because plants with moisture below 30 need watering.
function needsWater(list) {
    return list.filter((p) => p.moisture < 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));