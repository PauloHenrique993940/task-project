import { useLocation } from 'react-router-dom';
import Message from './../layout/Message';
import Container from '../layout/Container';
import Loading from '../layout/Loading';
import LinkButton from '../layout/LinkButton';
import styles from './Projects.module.css';
import ProjectCard from '../project/ProjectCard';
import { useState, useEffect } from 'react';

function Projects() {
  const [projects, setProjects] = useState([]);
  const [removeLoading, setRemoveLoading] = useState(false);

  const location = useLocation();
  const message = location.state ? location.state.message : '';

  useEffect(() => {
    const timer = setTimeout(() => {
      fetch('http://localhost:5000/projects', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      })
        .then((resp) => {
          if (!resp.ok) {
            throw new Error(`Erro: ${resp.status}`);
          }
          return resp.json();
        })
        .then((data) => {
          console.log('Projetos recebidos:', data);
          setProjects(data);
          setRemoveLoading(true);
        })
        .catch((err) => {
          console.error('Erro ao buscar projetos:', err);
          setRemoveLoading(true); // Evita ficar preso no Loading
        });
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  function removeProject(id) {
    // Atualiza o estado local primeiro
    setProjects((prevProjects) => prevProjects.filter((p) => p.id !== id));

    // DELETE no backend
    fetch(`http://localhost:5000/projects/${id}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
    })
      .then((resp) => {
        if (!resp.ok) throw new Error(`Erro ao remover: ${resp.status}`);
        return resp.json();
      })
      .catch((err) => console.error('Erro ao remover projeto:', err));
  }

  return (
    <div className={styles.project_container}>
      <div className={styles.title_container}>
        <h1>Meus Projetos</h1>
        <LinkButton to="/NewProject" text="Criar Projeto" />
      </div>

      {message && <Message type="success" msg={message} />}

      <Container customClass="start">
        {projects.length > 0 ? (
          projects.map((project) => (
            <ProjectCard
              key={project.id}
              id={project.id}
              name={project.name}
              budget={project.budget}
              category={project.category}
              handleRemove={removeProject}
            />
          ))
        ) : (
          !removeLoading && <Loading />
        )}

        {removeLoading && projects.length === 0 && (
          <p>Não há projetos cadastrados.</p>
        )}
      </Container>
    </div>
  );
}

export default Projects;

