const quesJSON = [
  {
    correctAnswer: "Three ",
    options: ["Two", "Three ", "Four", "Five"],
    question: "How many pieces of bun are in a Mcdonald's Big Mac?",
  },
  {
    correctAnswer: "L. Frank Baum",
    options: [
      "Suzanne Collins",
      "James Fenimore Cooper",
      "L. Frank Baum",
      "Donna Leon",
    ],
    question: "Which author wrote 'The Wonderful Wizard of Oz'?",
  },
  {
    correctAnswer: "Atlanta United",
    options: [
      "Atlanta United",
      "Atlanta Impact",
      "Atlanta Bulls",
      "Atlanta Stars",
    ],
    question: "Which of these is a soccer team based in Atlanta?",
  },
  {
    correctAnswer: "A Nanny",
    options: ["A Sow", "A Lioness", "A Hen", "A Nanny"],
    question: "A female goat is known as what?",
  },
  {
    correctAnswer: "P. L. Travers",
    options: [
      "J. R. R. Tolkien",
      "P. L. Travers",
      "Lewis Carroll",
      "Enid Blyton",
    ],
    question: "Which author wrote 'Mary Poppins'?",
  },
  {
    correctAnswer: "J. K. Rowling",
    options: [
      "J. R. R. Tolkien",
      "J. K. Rowling",
      "George R. R. Martin",
      "C. S. Lewis",
    ],
    question: "Who wrote 'Harry Potter and the Philosopher's Stone'?",
  },
  {
    correctAnswer: "William Shakespeare",
    options: [
      "William Wordsworth",
      "Charles Dickens",
      "William Shakespeare",
      "Jane Austen",
    ],
    question: "Which author wrote 'Romeo and Juliet'?",
  },
  {
    correctAnswer: "J. R. R. Tolkien",
    options: ["J. R. R. Tolkien", "C. S. Lewis", "George Orwell", "Mark Twain"],
    question: "Who is the author of 'The Hobbit'?",
  },
  {
    correctAnswer: "George Orwell",
    options: ["Aldous Huxley", "George Orwell", "Ray Bradbury", "H. G. Wells"],
    question: "Which author wrote '1984'?",
  },
  {
    correctAnswer: "Jane Austen",
    options: [
      "Emily Brontë",
      "Jane Austen",
      "Louisa May Alcott",
      "Virginia Woolf",
    ],
    question: "Who wrote 'Pride and Prejudice'?",
  },
  {
    correctAnswer: "Paulo Coelho",
    options: [
      "Paulo Coelho",
      "Gabriel García Márquez",
      "Isabel Allende",
      "Haruki Murakami",
    ],
    question: "Which author wrote 'The Alchemist'?",
  },
  {
    correctAnswer: "Mark Twain",
    options: [
      "Mark Twain",
      "Ernest Hemingway",
      "F. Scott Fitzgerald",
      "John Steinbeck",
    ],
    question: "Who wrote 'The Adventures of Tom Sawyer'?",
  },
];

// const questionObj = {
//   category: "Food & Drink",
//   id: "qa-1",
//   correctAnswer: "Three",
//   options: ["Two", "Three ", "Four", "Five"],
//   question: "How many pieces of bun are in a Mcdonald's Big Mac?",
// };

let score = 0;
let currentQuestion =0;
const totalScore =quesJSON.length;  

//Accessing all the required elements
const questionEl = document.getElementById("question");
const optionEl = document.getElementById("options");
const scoreEl = document.getElementById("score");
const nextEl = document.getElementById("next");

showQuestion();

nextEl.addEventListener("click",()=>{
  scoreEl.textContent = `Score: ${score} / ${totalScore}`; 
  nextQuestion();
});

function showQuestion(){
  //Destructuring the object
  const { correctAnswer, options, question } = quesJSON[currentQuestion];

  //setting question text content
  questionEl.textContent = question;

  const shuffledOptions = shuffleOptions(options);

  //populating the options div with the buttons
  shuffledOptions.forEach((opt) => {
    //creating button & appending it to the option div
    const btn = document.createElement("button");
    btn.textContent = opt;
    optionEl.appendChild(btn);

    //Event handling on the button
    btn.addEventListener("click", (event) => {
      if (opt === correctAnswer) {
        score++;
        scoreEl.textContent = `Score: ${score}`;
        alert("Correct Answer");
      } else {
        score = score - 0.25;
      }
      scoreEl.textContent = `Score: ${score} / ${totalScore}`;
      nextQuestion();
    });
  });
}
function nextQuestion() {
  currentQuestion++;
  optionEl.textContent = "";
  console.log(currentQuestion);
  if(currentQuestion >= quesJSON.length){
    questionEl.textContent = "Quiz Over! Thank you for playing.";
    nextEl.remove();
   }else{
    showQuestion();
  }
}
//Shuffling the Options
function shuffleOptions(options) {
  for (let i = options.length - 1; i >= 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  return options;
}
shuffleOptions([1, 2, 3, 4, 5]);
