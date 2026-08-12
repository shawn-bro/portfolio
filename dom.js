//navbar start
var tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".navbar",
        scroller: "body",
        start: "top 80%",
    }
});
tl.from(".navl h3", {
    y: -20,
    duration:0.35,
    opacity: 0,
});

tl.from(".navr span", {
    y: -30,
    opacity: 0,
    duration:0.5,
    stagger: 0.5
});
//navbar end
//home start
var tl1 = gsap.timeline({
    scrollTrigger: {
        trigger: "#home",
        scroller: "body",
        start: "top 70%"
    }
});

tl1.from(".homel1 i", {
    y: -20,
    duration:0.5,
    opacity: 0,
    stagger: 0.5
});

tl1.from(".homel2", {
    y: -20,
    duration:0.25,
    opacity: 0,
});
tl1.from(".im h1",{
    y:-20,
    duration:0.5,
    opacity:0
})

tl1.from(".decription",{
    y:-20,
    duration:0.5,
    opacity:0
})

function breakTheText() {
    var h1 = document.querySelector(".name h1");

    var h1Text = h1.textContent;
    var splittedText = h1Text.split("");
    var halfValue = splittedText.length / 2;

    var clutter = "";

    splittedText.forEach(function(elem, idx) {
        if (idx < halfValue) {
            clutter += `<span class="a">${elem}</span>`;
        } else {
            clutter += `<span class="b">${elem}</span>`;
        }
    });

    h1.innerHTML = clutter;
}
breakTheText();

gsap.from(".name h1 .a", {
    x: 80,
    duration: 0.6,
    delay: 0.5,
    stagger: 0.15,
    opacity: 0
});

gsap.from(".name h1 .b", {
    x: -80,
    duration: 0.6,
    delay: 0.5,
    stagger: -0.15,
    opacity: 0
});

gsap.from(".homer2", {
    y: -20,
    duration:0.25,
    opacity: 0,
    stagger:0.5
});
//home end
var tl2 = gsap.timeline({
    scrollTrigger: {
        trigger: "#about",
        scroller: "body",
        start: "top 70%",
        end:"top -90%",
        scrub:1
    }
});


tl2.from(".head h1",{
    y:-20,
    duration:0.5,
    opacity:0
})

tl2.from(".descrip",{
    y:-20,
    duration:0.5,
    opacity:0
})

tl2.from(".contact button",{
    y:-20,
    duration:0.5,
    opacity:0
})

tl2.from(".photo",{
    y:-20,
    duration:0.5,
    opacity:0
})

tl2.from(".box1 button",{
    x:-20,
    duration:0.25,
    opacity:0,
    stagger:0.1
})

tl2.from(".box2 button",{
    x:-20,
    duration:0.25,
    opacity:0,
    stagger:0.1
})

var tl3 = gsap.timeline({
    scrollTrigger: {
        trigger: "#projects",
        scroller: "body",
        start: "top 70%",
        end:"top -90%",
        scrub:1
    }
});
for(let i=0;i<=3;i++)
{
    tl3.from(`.container .top${i}`,{
    x:-20,
    duration:0.35,
    opacity:0,
})
}
for(let j=0;j<=3;j++)
{
    tl3.from(`.container .bottom${j}`,{
    x:-20,
    duration:0.35,
    opacity:0,
})
}
var tl4 = gsap.timeline({
    scrollTrigger: {
        trigger: "#contact",
        scroller: "body",
        start: "top 70%",
        end:"top -90%",
    }
});

tl4.from("form input",{
    x:-20,
    duration:0.35,
    opacity:0,
    stagger:0.35
})
tl4.from("form textarea",{
    x:-20,
    duration:0.35,
    opacity:0,
})
tl4.from("form button",{
    x:-20,
    duration:0.35,
    opacity:0,
})