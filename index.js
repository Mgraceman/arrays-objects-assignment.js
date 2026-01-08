const students = [
  { id: 1, name: 'Peter Parker', age: 20, grades: [85, 92, 78] },
  { id: 2, name: 'Segun Ayeni', age: 22, grades: [92, 88, 95] },
  { id: 3, name: 'Busola David', age: 23, grades: [78, 85, 90] },
  { id: 4, name: 'Bolu Badmus', age: 21, grades: [88, 92, 85] },
  { id: 5, name: 'Tunde Bakare', age: 24, grades: [95, 87, 92] },
  { id: 6, name: 'Mary Johnson', age: 25, grades: [80, 85, 78] },
  { id: 7, name: 'John Doe', age: 22, grades: [70, 75, 80] }
];

//function to calculate average of grades
function calculateAverage(grades) {
  const sum = grades.reduce((acc, grade) => acc + grade, 0);
  const avg = sum / grades.length;
 return Number(avg.toFixed(2));
}


//using map() to add 'average' property to each student
const studentsWithAverage = students.map(student => {
 return {
   ...student, //spread operator to copy existing properties
   average: calculateAverage(student.grades)
 };
});
console.log(studentsWithAverage);


//function to filter passing students
function getPassingStudents(students) {
  return students.filter(student => student.average >= 60);
}
const passingStudents = getPassingStudents(studentsWithAverage);
console.log(passingStudents);


//function to calculate class average
function calculateClassAverage(students) {
  const totalAverage = students.reduce((acc, student) => acc + student.average, 0);
  const classAvg = totalAverage / students.length;
  return Number(classAvg.toFixed(2));
}
const classAvg = calculateClassAverage(studentsWithAverage);
console.log(`Class Average: ${classAvg}`);


//function to find student by ID
function findStudentById(students, id) {
  const student = students.find(student => student.id === id);
  return student || null; // return null if not found
}
const student = findStudentById(studentsWithAverage, 3);
console.log(student);