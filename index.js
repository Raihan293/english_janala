const loadLessons = () =>{
    fetch('https://openapi.programming-hero.com/api/levels/all')
    .then(res => res.json())
    .then(values => {
        showLessons(values.data);
    })
}


const loadLevelcards = (level) => {
    const url = `https://openapi.programming-hero.com/api/words/${level}`
    fetch(url)
    .then(res => res.json())
    .then(data => {
        const btnClicked = document.getElementById(`btn-${level}`)
        console.log(data)
    })
}
showLessons = (data) => {

    const LessonContainer = document.getElementById('lessoncontainer');
    for (const lesson of data) {
        const lessonButton = document.createElement('button')
        lessonButton.innerHTML = `
        <button id="btn-${lesson.level_no}" oncliek="loadCards(${lesson.level_no})" class="btn btn-outline btn-primary font-bold text-lg flex ml-5 items-center"><i class="fa-solid fa-book-open"></i>Lesson-${lesson.level_no}</button>
        `
        LessonContainer.appendChild(lessonButton);
}
}

const loadCards =() => {
    fetch('https://openapi.programming-hero.com/api/words/all')
    .then(res => res.json())
    .then(items => {
        showCards(items.data)
    })
}

showCards = (values) => {
    const cardContainer = document.getElementById('Lessoncontainer')
    values.forEach(value => {
        const card = document.createElement('div')
        card.innerHTML = `
        <div class="rounded-lg bg-white p-10 flex flex-col items-center justify-center gap-5">
                    <h1 class="text-4xl font-bold">${value.word}</h1>
                    <p class="text-xl">Meaning /Pronounciation</p>
                    <h1 class="text-2xl">"${value.meaning} / ${value.pronounciation}"</h1>
                    <div class="flex justify-between gap-30 mt-5">
                        <button class="btn"><i class="fa-solid fa-circle-info"></i></button>
                        <button class="btn"><i class="fa-solid fa-circle-play"></i></button>
                    </div>
                </div>
        `
        cardContainer.appendChild(card)
    });
}




loadCards()
loadLessons()