let listMenu = document.getElementById('list-menu');
let menuIcon = document.getElementById('menu-icon');



menuIcon.onclick = function(){
  if(listMenu.style.maxWidth == '0px'){
    listMenu.style.maxWidth = '400px';
  }else{
    listMenu.style.maxWidth = '0px'
  }
}

// Genrate Bg Img Random

let landing = document.getElementsByClassName('landing')[0];

let BgImg = ['bg1.jpg','bg2.jpg','bg3.jpg'];

console.log()

setInterval(()=>{
  let bgRandom = Math.floor(Math.random() * BgImg.length);

landing.style.backgroundImage = 'url(img/' + BgImg[bgRandom] + ')';
},1000)

