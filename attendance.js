 <script>
    let students = JSON.parse(localStorage.getItem("students")) || [];

    function saveData() {
      localStorage.setItem("students", JSON.stringify(students));
    }

    function addStudent() {
      const nameInput = document.getElementById("studentName");
      const name = nameInput.value.trim();

      if (name === "") {
        alert("Please enter a name");
        return;
      }

      students.push({ name: name, status: "Absent" });
      nameInput.value = "";
      saveData();
      displayStudents();
    }

    function markPresent(index) {
      students[index].status = "Present";
      saveData();
      displayStudents();
    }

    function markAbsent(index) {
      students[index].status = "Absent";
      saveData();
      displayStudents();
    }

    function deleteStudent(index) {
      students.splice(index, 1);
      saveData();
      displayStudents();
    }

    function displayStudents() {
      const list = document.getElementById("studentList");
      list.innerHTML = "";

      students.forEach((student, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
          <span>
            ${student.name} - 
            <span class="${student.status === 'Present' ? 'present' : 'absent'}">
              ${student.status}
            </span>
          </span>

          <div class="actions">
            <button onclick="markPresent(${index})">Present</button>
            <button class="absent-btn" onclick="markAbsent(${index})">Absent</button>
            <button class="delete-btn" onclick="deleteStudent(${index})">Delete</button>
          </div>
        `;

        list.appendChild(li);
      });
    }

    // Load on page start
    displayStudents();
  </script>

</body>
</html>

