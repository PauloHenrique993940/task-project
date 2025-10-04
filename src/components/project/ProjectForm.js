import { useEffect, useState } from "react";
import Input from "../form/Input";
import Select from "../form/Select";
import SubmitButton from "../form/SubmitButton";
import styles from "./ProjectForm.module.css";

function ProjectForm({ handleSubmit, btnText, projectData }) {
  const [categories, setCategories] = useState([]);
  const [project, setProject] = useState(projectData || {});

  // Buscar categorias
  useEffect(() => {
    fetch("http://localhost:5000/categories", {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    })
      .then((resp) => resp.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error("Erro ao buscar categorias:", err));
  }, []);

  const submit = (e) => {
    e.preventDefault();
    console.log("Projeto enviado:", project); 
    handleSubmit(project);
  };

  function handleChange(e) {
    setProject({ ...project, [e.target.name]: e.target.value });
  }

  function handleCategory(e) {
    const selectedName = e.target.options[e.target.selectedIndex].text;
    setProject({
      ...project,
      category: selectedName, // salva como string
    });
  }

  return (
    <form onSubmit={submit} className={styles.projectForm}>
      <Input
        type="text"
        text="Nome do projeto"
        name="name"
        placeholder="Insira o nome do projeto"
        handleChange={handleChange}
        value={project.name || ""}
      />
      <Input
        type="number"
        text="Orçamento do projeto"
        name="budget"
        placeholder="Insira o orçamento total"
        handleChange={handleChange}
        value={project.budget || ""}
      />
      <Select
        text="Selecione a categoria"
        name="category"
        options={categories}
        handleChange={handleCategory}
        value={project.category || ""}
      />
      <SubmitButton text={btnText} />
    </form>
  );
}

export default ProjectForm;




