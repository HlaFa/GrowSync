var startedButton = document.querySelector("#started-btn")
function over(element) {
    element.style.backgroundColor = "#3b4598";
}
function out(element) {
    element.style.backgroundColor = "#485af2";
}
// ------------------------------------------------
var changedButton = document.querySelector("#change-btn");
var contents = document.querySelectorAll(".content");
function changeContent() {
    if (changedButton.innerText == "Make A Change") {
        contents[0].innerText = "What We do"
        contents[1].innerText = "Paragraphs are the building blocks of papers.and appearance do not determine whether a section in a paper is a paragraph. For instance, in some styles of writing, particularly journalistic styles, a paragraph can be just one sentence long. Ultimately, a paragraph is a sentence or group of sentences that support one main idea. In this handout, we will refer to this as the “controlling idea,” because it controls what happens in the rest of the paragraph. Many students define paragraphs in terms of length: a paragraph is a group of at least five sentences, a paragraph is half a page long, etc. In reality, though, the unity and coherence of ideas among sentences is what constitutes a paragraph."
        contents[2].innerText = "Change Back"
        contents[3].src = "images/features.png";
    } else {
        contents[0].innerText = "Who we are"
        contents[1].innerText = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam quasi repudiandae, repellat voluptatum vitae veniam necessitatibus sapiente facere ex qui quas laboriosam, at iure exercitationem! Temporibus sunt minima officiis quasi at asperiores amet magni eos quos incidunt, assumenda veniam nam unde est commodi deleniti? Consequatur, facere aliquid. Voluptate, repellat. Accusamus, quibusdam? Impedit voluptas aspernatur atque nemo dolores sequi repudiandae quia, fuga distinctio consequuntur consequatur architecto possimus et omnis pariatur reiciendis eos blanditiis quidem! Debitis accusantium voluptatem minima delectus nihil nulla modi molestiae animi. Hic, repellat unde! Pariatur iure aperiam obcaecati autem beatae optio? Consequuntur, nisi beatae laudantium pariatur possimus dolor."
        contents[2].innerText = "Make A Change"
        contents[3].src = "images/about.jpg"
    }

}
// ------------------------------------------------
var servicedButton = document.querySelector("#serviced-btn");
function addService() {
    var article=document.querySelector("article")
    img = document.createElement('img'),
    div = document.createElement('div'),
    text = document.createTextNode('Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ut odit assumenda quod mollitia dolores! Delectus id excepturi provident facere nulla!');
    img.src = 'images/features.png';
    img.height = "150"
    div.appendChild(img);
    div.appendChild(text);
    div.style.backgroundColor = "#fff"
    div.style.marginTop = "100"
    div.style.marginRight = "100"
    div.style.width = "400"
    div.style.display="inline"
    div.style.padding="10px"
    div.style.marginRight = "28px"
    div.style.marginTop="20px"
    article.appendChild(div)
}
/* */
// const nav = document.getElementById('mynav');
// window.onscroll = function () { 
//     if (document.body.scrollTop > 80 ) {
//         myNav.classList.add("nav-colored");
//         myNav.classList.remove("nav-transparent");
//     } 
//     else {
//         myNav.classList.add("nav-transparent");
//         myNav.classList.remove("nav-colored");
//     }
// };
