import styles from './Project.module.css';
import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Loading from '../layout/Loading';
import Container from '../layout/Container';

export default function Project() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showProjectForm, setShowProjectForm] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetch(`http://localhost:5000/projects/${id}`, {
        method: "GET",
        headers: { 'Content-Type': 'application/json' },
      })
        .then((response) => {
          if (!response.ok) throw new Error(`Erro: ${response.status}`);
          return response.json();
        })
        .then((data) => {
          console.log('Projeto recebido:', data);
          setProject(data);
          setLoading(false);
        })
        .catch((err) => {
          console.error('Erro no fetch:', err);
          setError(err.message);
          setLoading(false);
        });
    }, 2000);

    return () => clearTimeout(timer); // limpa o timer se desmontar
  }, [id]);

  function toggleProjectForm() {
    setShowProjectForm(!showProjectForm);
  }

  // Estado de carregamento
  if (loading) return <Loading />;
  // Estado de erro
  if (error) return <p>Erro: {error}</p>;
  // Nenhum projeto retornado
  if (!project) return <p>Projeto não encontrado.</p>;

  return (
    <Container customClass="column">
      <div className={styles.project_details}>
        <h1>Projeto: {project.name || "Sem nome"}</h1>
        <button onClick={toggleProjectForm} className={styles.edit_btn}>
          {!showProjectForm ? 'Editar projeto' : 'Fechar'}
        </button>

        {!showProjectForm ? (
          <div>
            <p>
              <span>Categoria:</span> {project.category || "Não definida"}
            </p>
          </div>
        ) : (
          <div>
            <p>
              <span>Total de Orçamento:</span> R${project.budget ?? 0}
            </p>
            <p>
              <span>Total Utilizado:</span> R${project.cost ?? 0}
            </p>
          </div>
        )}
      </div>
    </Container>
  );
}

