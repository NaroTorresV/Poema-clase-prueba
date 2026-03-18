gsap.registerPlugin(ScrollTrigger);

let section = document.getElementById("poem-section");
let masks = document.querySelectorAll(".poem-mask"); //toma todo aunque ocupa el .

let timeline; //una mauscoherramienta misteriosa variable que nos servira despues

timeline = gsap.timeline({
    scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=2500", //tras sumar hasta 2500 acaba el trigger
        scrub: 1,
        pin: true,
        //con este marcador de abajo se puede ver como funciona el scroll
        //markers: true
    }
});

timeline.to(masks,{
xPercent:102, 
stagger: 0.6, //delay para el revelado de las líneas
ease: "none"
});