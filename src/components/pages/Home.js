import styles from './Home.module.css';
import { ClipboardList, CheckCircle2, Users } from 'lucide-react'; 
import LinkButton from '../layout/LinkButton';

function Home() {
  return (
    <section className={styles.home_container}>
      <div className={styles.text_content}>
        <h1>
          Bem-vindo ao <span className={styles.highlight}>Task-Project</span> 🚀
        </h1>
        <p className={styles.subtitle}>
          Gerencie seus projetos com eficiência e transforme ideias em entregas de sucesso.
        </p>

        <ul className={styles.features}>
          <li>✔ Priorize tarefas e mantenha o foco no que importa</li>
          <li>✔ Cumpra prazos com organização e planejamento</li>
          <li>✔ Aumente a produtividade e colaboração da sua equipe</li>
          <li>✔ Visualize o progresso de cada projeto em tempo real</li>
          <li>✔ Centralize informações e reduza retrabalho</li>
        </ul>

        <LinkButton to="/NewProject" text="Comece agora" />
      </div>

      {/* 🔗 Ícones principais */}
      <div className={styles.image_container}>
        <div className={styles.icon_grid}>
          <ClipboardList className={styles.icon} />
          <CheckCircle2 className={styles.icon} />
          <Users className={styles.icon} />
        </div>
        <p className={styles.icon_text}>
          Organize tarefas, valide entregas e colabore com sua equipe de forma intuitiva.
        </p>

        {/* 📊 Estatísticas rápidas */}
        <div className={styles.stats_container}>
          <div className={styles.stat}>
            <span className={styles.stat_number}>120+</span>
            <span className={styles.stat_label}>Projetos concluídos</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.stat_number}>50+</span>
            <span className={styles.stat_label}>Equipes ativas</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.stat_number}>98%</span>
            <span className={styles.stat_label}>Satisfação dos usuários</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;

