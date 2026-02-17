import { initQuizz } from './quizz.js';
import './style.css';

document.querySelector('#app').innerHTML = `
        <div class="header">
          <img src="/question.svg" width="120" height="144" alt="Quiz illustration" class="logo">
          <h1>My Quizz</h1>
          Pour accéder a la page /about <a href="about/">click ici</a>
        </div>


        <div class="topnav">
          <!-- Remplacement des 20 icônes Font Awesome par 5 liens texte simples -->
          <!-- Économie: suppression du chargement de font-awesome.min.css (~30KB gzipped) -->
          <a href="#" class="social-link">Facebook</a>
          <a href="#" class="social-link">Twitter</a>
          <a href="#" class="social-link">LinkedIn</a>
          <a href="#" class="social-link">YouTube</a>
          <a href="#" class="social-link">Instagram</a>
        </div>

        <div class="row">
            <div class="card">
              <h1>Nom étudiant</h1>
              <h5>description</h5>
              <div id="quiz">
                <h1>A TOI DE JOUER</h1>
                <div id="question"></div>
                <div id="proposals"></div>
              </div>
          </div>

        </div>

        <footer class="footer">
          <h2>@2024</h2>
        </footer>
`

initQuizz();