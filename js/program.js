document.addEventListener("DOMContentLoaded", () => {
  fetch("./data/program.json")
    .then((response) => response.json())
    .then((data) => {
      document.getElementById("student-photo").src = data.student.photo;
      document.getElementById("student-name").textContent = data.student.name;
      document.getElementById("student-email").href =
        "mailto:" + data.student.email;
      document.getElementById("student-email").textContent = data.student.email;

      document.getElementById("program-title").href = data.program.url;
      document.getElementById("program-title").textContent = data.program.title;

      document.getElementById("supervisor-photo").src = data.supervisor.photo;
      document.getElementById("supervisor-name").textContent =
        data.supervisor.name;
      document.getElementById("supervisor-email").href =
        "mailto:" + data.supervisor.email;
      document.getElementById("supervisor-email").textContent =
        data.supervisor.email;
      document.getElementById("supervisor-url").href = data.supervisor.url;

      document.getElementById("manager-photo").src = data.manager.photo;
      document.getElementById("manager-name").textContent = data.manager.name;
      document.getElementById("manager-email").href =
        "mailto:" + data.manager.email;
      document.getElementById("manager-email").textContent = data.manager.email;
      document.getElementById("manager-url").href = data.manager.url;
    })
    .catch((err) => console.error("Ошибка загрузки данных:", err));
});
