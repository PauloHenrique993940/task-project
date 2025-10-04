import { Link } from 'react-router-dom';
import styles from './ProjectCard.module.css';

export default function ProjectCard({ id, name, budget, category, handleRemove }) {
  return (
    <div className={styles.project_card}>
      <h4>{name}</h4>

      <p className={styles.budget}>
        <span>Orçamento:</span> R$ {budget}
      </p>

      <p className={styles.category}>
        <span className={styles.category_dot}></span>
        {typeof category === "object" ? category?.name : category || "Sem categoria"}
      </p>

      <div className={styles.actions}>
        <Link to={`/project/${id}`} className={styles.edit_btn}>✏️ Editar</Link>
        <button
          className={styles.remove_btn}
          onClick={() => handleRemove(id)}
        >
          🗑 Remover
        </button>
      </div>
    </div>
  );
}

