let jokes = [
  "Why don't scientists trust atoms? Because they make up everything!",
  "Why did the bicycle fall over? It was two-tired.",
  "Why can’t your nose be 12 inches long? Because then it would be a foot!",
  "What do you call cheese that isn't yours? Nacho cheese!",
  "Why did the scarecrow win an award? Because he was outstanding in his field.",
  "How do you organize a space party? You planet.",
  "What do you call a fake noodle? An impasta.",
  "Why was the math book sad? It had too many problems.",
  "What do you call a bear with no teeth? A gummy bear!",
  "What did one wall say to the other wall? 'I'll meet you at the corner.'"
];
console.log(jokes.length);

let emojiDisplay = document.querySelector('.emojiDisplay')
let userResponse = document.querySelector('.userResponse')
let enableJoke = document.querySelector('.enablejoke')
let jokeDisplay = document.querySelector('.jokeDisplay')
let buttonOne = document.querySelector('.buttonOne')
let buttonTwo = document.querySelector('.buttonTwo')
let emojiResponse = document.querySelector('.emojiResponse')

enableJoke.addEventListener('click', function(){
  let randomJoke = jokes[Math.floor(Math.random() * 10)]
    jokeDisplay.innerHTML = `${randomJoke}`
    enableJoke.style.display = 'none'
    buttonOne.style.display = 'block'
    buttonTwo.style.display = 'block'
})
buttonOne.addEventListener('click', function(){
  userResponse.innerHTML = 'Haha, you got me ! 🤣'
  emojiDisplay.innerHTML = '😀'
  emojiResponse.innerHTML = 'Thanks !'
  jokeDisplay.style.display = 'none'
  buttonTwo.style.display = 'none'
})

buttonTwo.addEventListener('click', function(){
  userResponse.innerHTML = 'Lame ! 😒'
  emojiDisplay.innerHTML = '😑'
    emojiResponse.innerHTML = 'I will try my best.'
  jokeDisplay.style.display = 'none'
buttonOne.style.display = 'none'
})