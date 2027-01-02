import styles from './App.module.css';
import About from './Components/About/About';
import Contact from './Components/Contact/Contact';
import Curriculum from './Components/Curriculum/Curriculum';
import Navbar from './Components/Navbar/Navbar';
import Options from './Components/Options/Options';
import { PageProvider } from './Components/PageContext';
import Portfolio from './Components/Portfolio/Portfolio';
import Privacy from './Components/Privacy/Privacy';
import Resources from './Components/Resources/Resources';
import Sidebar from './Components/Sidebar/Sidebar';
import Skills from './Components/Skills/Skills';

function App() {
  return (
    <main>
      <div className={styles.asideContainer}>
        <Sidebar isAvailable='limited' />
        <Options />
      </div>
      <PageProvider>
        <div className={styles.mainContent}>
          <Navbar />
          <About />
          <Curriculum />
          <Skills />
          <Portfolio />
          <Resources />
          <Contact />
          <Privacy />
        </div>
      </PageProvider>
    </main>
  );
}

export default App;
