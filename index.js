let viewCount = localStorage.getItem('viewCount') || 0;
viewCount++;
localStorage.setItem('viewCount', viewCount);
document.getElementById('viewCount').textContent = viewCount; 

const themes = document.getElementById('themes')




let offNode = document.querySelector ('.off');
let onNode = document.querySelector ('.on');
let pageNode = document.querySelector ('.smart')
let text_1Node = document.querySelector ('.text_1')
let text_2Node = document.querySelector ('.text_2')
let text3Node = document.querySelector ('.text3')

offNode.addEventListener('click', function () {
    pageNode.classList.add('night')
    text_1Node.classList.add('text-light_1')
    text_2Node.classList.add('text-light_2')
    text3Node.classList.add('text-light_3')
})

onNode.addEventListener('click', function () {
    pageNode.classList.remove('night')
    text_1Node.classList.toggle('text-light_1')
    text_2Node.classList.toggle('text-light_2')
    text3Node.classList.toggle('text-light_3')
})

