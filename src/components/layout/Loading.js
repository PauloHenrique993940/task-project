import loading from '../../img/loading.gif';
import styles from './Loading.module.css';

export default function Loading(){
  return(
    <div className={styles.loading_container}>
      <img className={styles.loader} src={loading} alt='Loadind' />
    </div>
  )

}