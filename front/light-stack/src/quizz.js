import { evaluate, getAnswers, getProposalApi, getQuestionsApi, saveAnswer } from './store.js';

export let quizzData;
export let currentQuestion;
export let score;
let questionElement;
let proposalsElement;

export function initQuizz(questions) {
  quizzData = [];
  localStorage.clear();
  
  questionElement = document.getElementById("question");
  proposalsElement = document.getElementById("proposals");
    
  currentQuestion = 0;
  score = 0;

  showQuestion();
}
  
async function showQuestion() {
  quizzData = await getQuestionsApi();
    
  // Utilisation de Promise.all pour paralléliser les requêtes de proposals
  // au lieu de les faire séquentiellement (évite N requêtes en série)
  const proposalsPromises = quizzData.map(question => getProposalApi(question.id));
  const allProposals = await Promise.all(proposalsPromises);

  quizzData.forEach((question, index) => {
    question.proposals = allProposals[index];
  });

  const question = quizzData[currentQuestion];
  questionElement.innerText = question.label
  
  proposalsElement.innerHTML = "";
  question.proposals.forEach(proposal => {
    const button = document.createElement("button");
    button.innerText = proposal.label;
    proposalsElement.appendChild(button);
    button.addEventListener("click", selectAnswer);
  });
}
  
async function selectAnswer(e) {
  const selectedButton = e.target;
  let proposals = quizzData[currentQuestion].proposals;

  let chosedProposal = [];
  for (let i = 0; i < proposals.length; i++) {
      
    if (selectedButton.innerText === proposals[i].label) {
      chosedProposal.push(proposals[i]);
    }
  }

  let point = await evaluate(chosedProposal);

  score = score + point;
  
  currentQuestion++;
  
  if (currentQuestion < quizzData.length) {
    showQuestion();
  } else {
    showResult();
  }
}
  
async function showResult() {
  quiz.innerHTML = `
    <h1>Quizz Fini!</h1>
    <p>Ton score: ${score}/${quizzData.length}</p>
  `;
}