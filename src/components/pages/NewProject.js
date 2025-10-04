import { useNavigate } from "react-router-dom";
import { PlusCircle } from "lucide-react";
import ProjectForm from "../project/ProjectForm";
import styles from "./NewProject.module.css";

function NewProject() {
  const navigate = useNavigate();

  function createPost(project) {
    // Inicializa valores
    project.cost = 0;
    project.services = [];

    fetch("http://localhost:5000/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(project),
    })
    .then((resp) => resp.json())
    .then((data) => {
      console.log("Projeto criado:", data);
        // ✅ utilizando navigate
      navigate("/projects", {
        state: { message: "Projeto criado com sucesso!" },
        replace: true,
      });
    })
    .catch((err) => console.error("Erro ao criar projeto:", err));
  }

  return (
    <div className={styles.newproject_container}>
      <h1 className={styles.title}>
        Criar Projeto <PlusCircle className={styles.icon} size={22} />
      </h1>
      <p>Crie seu projeto para depois adicionar os serviços</p>
      <ProjectForm handleSubmit={createPost} btnText="Criar Projeto" />
    </div>
  );
}

export default NewProject;
