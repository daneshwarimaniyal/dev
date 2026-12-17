// MAIN BRANCH: shared state and rendering
let students = JSON.parse(localStorage.getItem('gitPracticeStudents') || '[]');
const form = document.querySelector('#student-form');
const search = document.querySelector('#search');
const records = document.querySelector('#records');
const message = document.querySelector('#message');
function save() { localStorage.setItem('gitPracticeStudents', JSON.stringify(students)); }
function render() {
  records.replaceChildren();
  for (const student of filterStudents(students)) {
    const row = records.insertRow();
    for (const value of [student.roll, student.name, student.department]) row.insertCell().textContent = value;
    const button = document.createElement('button');
    button.textContent = 'Delete';
    button.addEventListener('click', () => deleteStudent(student.roll));
    row.insertCell().append(button);
  }
  updateCount();
}
// FEATURE: ADD STUDENT — Member 2 edits this section
form.addEventListener('submit', event => {
  event.preventDefault();
  message.textContent = 'TODO: implement adding a student and saving records.';
});
// FEATURE: SEARCH STUDENT — Member 3 edits this section
function filterStudents(list) {
  // TODO: filter by name, roll number or department.
  return list;
}
search.addEventListener('input', render);
// FEATURE: DELETE STUDENT — Member 4 edits this section
function deleteStudent(roll) {
  message.textContent = 'TODO: implement deleting a student.';
}
function updateCount() {
  // TODO: display the actual total student count.
  document.querySelector('#count').textContent = 0;
}
render();
