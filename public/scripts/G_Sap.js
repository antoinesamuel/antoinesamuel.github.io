    document.addEventListener("DOMContentLoaded", (event) => {
        gsap.registerPlugin(ScrollTrigger,SplitText,TextPlugin)
  // gsap code here!
    // Custom Cursor un curseur personnalisé qui suit les mouvements de la souris avec une animation fluide
    const cursor = document.getElementById('custom-cursor');
    const follower = document.getElementById('cursor-follower');
    window.addEventListener('mousemove', (e) => {
        gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.1 });
        gsap.to(follower, { x: e.clientX - 16, y: e.clientY - 16, duration: 0.3 });
    });
    //Loading Screen
    //Texte d'entree
    document.fonts.ready.then(() => {
    // 1. On sépare le texte en caractères
    let split = new SplitText("#loadertext", { type: "chars" });
    
    // 2. On s'assure que le conteneur est visible, mais on masque les caractères
    gsap.set(split.chars, { opacity: 0 });

    // 3. Animation de dactylographie
    gsap.to(split.chars, {
        opacity: 1,
        stagger: 0.1,      // Vitesse entre chaque lettre (ex: 0.1s)
        duration: 0.05,     // Apparition instantanée de chaque lettre
        ease: "back",
        onComplete: () => {
            // Optionnel : Recombiner le texte à la fin
            document.getElementById("loader").classList.remove("flex");
            document.getElementById("loader").classList.add("hidden"); // Si vous voulez que le texte disparaisse après l'animation
        }
    });    
});

    /*
    const tl = gsap.timeline();
    tl.to(".loader", {
        scaleY: 0,
        transformOrigin: "bottom",
        duration: 1.5,
        ease: "expo.inOut",
        delay: 1
    })*/

    //Effet de magnet sur ma photo
    const profil = document.getElementById('photoDeProfil');
        profil.addEventListener('mousemove', (e) => {
            const rect = profil.getBoundingClientRect();
            const x = (e.clientX - rect.left - rect.width / 2) * 0.4;
            const y = (e.clientY - rect.top - rect.height / 2) * 0.4;
            gsap.to(profil, { x: x, y: y, duration: 0.3 });
        });
        profil.addEventListener('mouseleave', () => {
            gsap.to(profil, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
        });

        //Scroll Horizontal
    document.fonts.ready.then(() => {
    const sections = gsap.utils.toArray(".sectionCompetence");
    const container = document.querySelector(".horizontal-container");
    
    const contents = [
        "Mon outil de travail principal pour le Backend et les API REST.",
        "Utilisé pour des Web Apps robustes et structurées.",
        "Idéal pour des interfaces dynamiques et réactives.",
        "Gestion de bases de données relationnelles complexes.",
        "Le combo parfait pour un design moderne et responsive.",
        "Création d'identités visuelles et de maquettes UI/UX."
    ];

    // 1. Animation de défilement horizontal
    let scrollTween = gsap.to(container, {
        xPercent: -100 * (sections.length - 1), // Déplace de 700% vers la gauche si 6 sections
        ease: "none",
        scrollTrigger: {
            trigger: "#horizontal-wrapper",
            pin: true,           // Bloque la page verticalement
            scrub: true,            // Lie l'animation au mouvement du scroll
            snap: 1 / (sections.length - 1), // Aimante les sections pour un défilement fluide et précis afin de ne pas rester entre deux sections
            end: () => "+=" + container.offsetWidth
        }
    });

    // 2. Animation Typewriter déclenchée par l'entrée de chaque section
    sections.forEach((section, i) => {
        const textElement = section.querySelector(".typewriter-text");
        const btnContainer = section.querySelector(".btn-container");

        gsap.timeline({
            scrollTrigger: {
                trigger: section,
                containerAnimation: scrollTween, // Indispensable pour détecter l'entrée horizontale
                start: "left center",            // Déclenche quand la gauche de la section arrive au centre
                toggleActions: "play none none none"
            }
        })
        .to(textElement, {
            duration: 2,
            text: contents[i],
            ease: "none"
        })
        .to(btnContainer, {
            opacity: 1,
            y: -10,
            duration: 0.5
        }, "-=0.2");
    });
});
    });
    //Fin de l'effet de magnet sur ma photo