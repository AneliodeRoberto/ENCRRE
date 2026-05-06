/*pegaremos o valor do slide inicial e tambem verificaremos o estao do botao do primeiro slide*/
let count = 1;
document.getElementById("botao1").checked = true;
/*esta funcao serve para determinar o tempo que cada slide passara na tela ,ou seja quanto tempo leva de uma imagem para outra na tela*/
setInterval(function(){
    nextImage();
}, 3500)

/*esta e a fumcao que verifica qual slide esta na tela e identifica qual slide colocar a  seguir,e estas vendo
aquele eento DOM,ele serve para mostrar o slide correto*/
function nextImage(){
    count++;
    if(count > 4){
        count = 1;
    }
    document.getElementById("botao"+ count).checked = true;
}

/*barrra de navegacao la no cu de judas*/
class MobileNavbar {
    constructor(Menu, Lista_nav, navLinks) {
        this.menu = document.querySelector(Menu);
        this.lista_nav = document.querySelector(Lista_nav);
        this.navLinks = document.querySelectorAll(navLinks);
        this.activeClass = "active";

        this.handleClick = this.handleClick.bind(this);
    }
    animateLinks(){
        this.navLinks.forEach((link) => {
            link.style.animation
            ? (link.style.animation = "")
            : (link.style.animation = "lista_navFade 0.5s ease forwards 0.3s");
        });
    }
    
    handleClick() {
        this.lista_nav.classList.toggle(this.activeClass);
        this.menu.classList.toggle(this.activeClass);
        this.animateLinks();
    }

    addClickEvent (){
        this.menu.addEventListener("click",this.handleClick)
    }

    init() {
        if (this.menu) {
            this.addClickEvent();
            };
            return this;
        }
       
    }


const mobileNavbar = new MobileNavbar(
    ".menu",
    ".lista_nav",
    ".lista_nav li",
);

mobileNavbar.init();