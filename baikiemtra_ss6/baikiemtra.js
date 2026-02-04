// Câu 2
let numbers = [100, 200, 300, 400];
for (const number of numbers) {
  console.log(number);
}
for (let number in numbers) {
  console.log(number);
}
let sum = 0;
for (let i = 0; i < numbers.length; i++) {
  if (i % 2 === 0) {
    sum += numbers[i];
  }
}
console.log(sum);
// for (let i = 0; i < numbers.length; i++) {
//   console.log("vị trí của mảng i:", numbers[i]);
// }

// Câu 1
let nameStudents = "Quý,Nam,Lan,Hùng,Nam";
let arrStudents = nameStudents.split(",");
console.log(arrStudents);
console.log("Vị trí đầu tiên của Nam trong mảng là: ");
