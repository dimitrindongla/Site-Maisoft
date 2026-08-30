//menu

  const langBtn    = document.getElementById('langBtn');
  const langMenu   = document.getElementById('langMenu');
  const langArrow  = document.getElementById('langArrow');
  const langFlag   = document.getElementById('langFlag');
  const langTextSm = document.getElementById('langTextSm');
  const langTextLg = document.getElementById('langTextLg');

  // Ouvrir / fermer
  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = !langMenu.classList.contains('invisible');

    if (isOpen) {
      langMenu.classList.add('opacity-0', 'invisible');
      langMenu.classList.remove('opacity-100', 'visible');
      langArrow.classList.remove('rotate-180');
    } else {
      langMenu.classList.remove('opacity-0', 'invisible');
      langMenu.classList.add('opacity-100', 'visible');
      langArrow.classList.add('rotate-180');
    }
  });

  // Changer la langue
  function changerLangue(code, nom, drapeau) {
    // Mettre à jour le drapeau et le texte du bouton
    langFlag.src      = drapeau;
    langTextSm.textContent = nom;
    langTextLg.textContent = nom;

    // Fermer le menu
    langMenu.classList.add('opacity-0', 'invisible');
    langMenu.classList.remove('opacity-100', 'visible');
    langArrow.classList.remove('rotate-180');
  }

  // Fermer en cliquant ailleurs
  document.addEventListener('click', () => {
    langMenu.classList.add('opacity-0', 'invisible');
    langMenu.classList.remove('opacity-100', 'visible');
    langArrow.classList.remove('rotate-180');
  });




// burger

// ── Burger menu ──────────────────────────────────────
  const burgerBtn  = document.getElementById('burgerBtn');
  const burgerIcon = document.getElementById('burgerIcon');
  const mobileMenu = document.getElementById('mobileMenu');

  burgerBtn.addEventListener('click', () => {
    const isOpen = !mobileMenu.classList.contains('hidden');

    if (isOpen) {
      // Fermer
      mobileMenu.classList.add('hidden');
      burgerIcon.classList.remove('fa-xmark');
      burgerIcon.classList.add('fa-bars');
    } else {
      // Ouvrir
      mobileMenu.classList.remove('hidden');
      burgerIcon.classList.remove('fa-bars');
      burgerIcon.classList.add('fa-xmark'); // icône X quand ouvert
    }
  });

  // ── Services mobile ──────────────────────────────────
  const servicesMobileBtn   = document.getElementById('servicesMobileBtn');
  const servicesMobileMenu  = document.getElementById('servicesMobileMenu');
  const servicesMobileArrow = document.getElementById('servicesMobileArrow');

  servicesMobileBtn.addEventListener('click', () => {
    const isOpen = !servicesMobileMenu.classList.contains('hidden');

    if (isOpen) {
      servicesMobileMenu.classList.add('hidden');
      servicesMobileMenu.classList.remove('flex');
      servicesMobileArrow.classList.remove('rotate-180');
    } else {
      servicesMobileMenu.classList.remove('hidden');
      servicesMobileMenu.classList.add('flex');
      servicesMobileArrow.classList.add('rotate-180');
    }
  });
















//hero
const slider = document.getElementById('slider');
const dots = document.querySelectorAll('.dot');
const total = 3;    // nombre de vrais slides
const delay = 5000; // 5 secondes
let current = 0;
let autoplay;

function updateDots(index) {
  dots.forEach((dot, i) => {
    const actif = i === index % total;
    dot.classList.toggle('bg-white', actif);
    dot.classList.toggle('scale-125', actif);
    dot.classList.toggle('bg-white/40', !actif);
  });
}

function goTo(index) {
  // Déplacer le slider (chaque slide = 25% de 400vw)
  slider.style.transform = `translateX(-${index * 25}%)`;
  updateDots(index);
}

function next() {
  current++;
  goTo(current);

  // On vient d'afficher le clone (position 3 = clone du slide 1)
  // Attendre la fin de l'animation puis sauter invisiblement au vrai slide 1
  if (current === total) {
    setTimeout(() => {
      // Couper l'animation
      slider.classList.remove('transition-transform', 'duration-700');

      // Sauter au vrai slide 1 sans animation
      current = 0;
      slider.style.transform = `translateX(0%)`;

      // Forcer le navigateur à prendre en compte le saut
      slider.offsetWidth;

      // Réactiver l'animation
      slider.classList.add('transition-transform', 'duration-700');

    }, 700); // même durée que la transition
  }
}

function startAutoplay() {
  autoplay = setInterval(next, delay);
}

function resetAutoplay() {
  clearInterval(autoplay);
  startAutoplay();
}

// Clic sur les dots
dots.forEach(dot => {
  dot.addEventListener('click', () => {
    current = +dot.dataset.index;
    goTo(current);
    resetAutoplay();
  });
});

// Démarrage
goTo(0);
startAutoplay();


//statisiques

// Fonction qui anime un compteur de 0 jusqu'à sa cible
function animerCompteur(element) {
  const cible = +element.getAttribute('data-target');
  const duree = 2000; // durée totale en ms
  const etapes = 60;   // nombre de mises à jour
  const interval = duree / etapes;
  const increment = cible / etapes;
  let valeur = 0;

  const timer = setInterval(() => {
    valeur += increment;

    if (valeur >= cible) {
      element.textContent = cible; // valeur finale exacte
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(valeur);
    }
  }, interval);
}

// Déclencher UNIQUEMENT quand la section est visible
const compteurs = document.querySelectorAll('.counter');
let anime = false; // évite de relancer l'animation

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !anime) {
      anime = true; // ne se lance qu'une seule fois
      compteurs.forEach(c => animerCompteur(c));
    }
  });
}, {
  threshold: 0.3 // se déclenche quand 30% de la section est visible
});

// Observer la section des statistiques
const section = document.querySelector('.stats-section');
observer.observe(section);


//RUSS


document.addEventListener("DOMContentLoaded", function () {
  initTestimonialSlider();
  initPartnerCarousel();
});

function initTestimonialSlider() {
  const track = document.getElementById("testimonialTrack");
  const dots = Array.from(document.querySelectorAll("#testimonialDots .slider-dot"));
  if (!track) return;

  const slides = Array.from(track.querySelectorAll(".testimonial-card"));
  const slideCount = slides.length;
  if (!slideCount) return;

  slides.forEach((slide) => {
    const clone = slide.cloneNode(true);
    track.appendChild(clone);
  });

  let currentIndex = 0;
  let slideTimeout = null;
  let isPaused = false;
  let itemWidth = 0;

  function calculateSize() {
    const trackStyle = window.getComputedStyle(track);
    const gap = parseFloat(trackStyle.gap) || 0;
    itemWidth = slides[0].offsetWidth + gap;
  }

  function getVisualIndex() {
    return currentIndex === slideCount ? 0 : currentIndex;
  }

  function updateDotState() {
    if (!dots.length) return;
    const visualIndex = getVisualIndex();
    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === visualIndex);
    });
  }

  function setPosition(index, withTransition = true) {
    currentIndex = index;
    track.style.transition = withTransition ? "transform 500ms ease" : "none";
    track.style.transform = `translateX(-${currentIndex * itemWidth}px)`;
    updateDotState();
  }

  function handleTransitionEnd(event) {
    if (event.propertyName !== "transform") return;
    if (currentIndex === slideCount) {
      track.style.transition = "none";
      currentIndex = 0;
      track.style.transform = `translateX(-${currentIndex * itemWidth}px)`;
      track.offsetWidth;
      updateDotState();
    }
  }

  function nextSlide() {
    setPosition(currentIndex + 1, true);
    startAutoSlide();
  }

  function startAutoSlide() {
    clearTimeout(slideTimeout);
    if (isPaused) return;
    slideTimeout = setTimeout(nextSlide, 5000);
  }

  function pauseAutoSlide() {
    isPaused = true;
    clearTimeout(slideTimeout);
  }

  function resumeAutoSlide() {
    isPaused = false;
    startAutoSlide();
  }

  if (dots.length) {
    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        setPosition(index, true);
        pauseAutoSlide();
        setTimeout(resumeAutoSlide, 5000);
      });
    });
  }

  track.addEventListener("mouseenter", pauseAutoSlide);
  track.addEventListener("mouseleave", resumeAutoSlide);
  track.addEventListener("transitionend", handleTransitionEnd);

  window.addEventListener("resize", () => {
    calculateSize();
    setPosition(getVisualIndex(), false);
  });

  calculateSize();
  setPosition(0, false);
  startAutoSlide();
}

function initPartnerCarousel() {
  const track = document.querySelector('.carousel-track');
  const container = document.querySelector('.carousel-container');
  const items = document.querySelectorAll('.carousel-item');
  if (!track || !container || !items.length) return;

  let isDragging = false;
  let startPos = 0;
  let currentTranslate = 0;
  let prevTranslate = 0;
  let animationID = null;

  // Clone les éléments pour un défilement infini
  items.forEach(item => {
    const clone = item.cloneNode(true);
    track.appendChild(clone);
  });

  const itemWidth = 225 + 40; // largeur + gap
  const totalWidth = items.length * itemWidth;
  let scrollSpeed = 0.5;

  function animation() {
    if (!isDragging) {
      currentTranslate -= scrollSpeed;
      if (Math.abs(currentTranslate) >= totalWidth) {
        track.style.transition = 'none';
        currentTranslate += totalWidth;
        track.style.transform = `translateX(${currentTranslate}px)`;
        track.offsetHeight;
        track.style.transition = 'transform 0.3s ease-out';
      }
      track.style.transform = `translateX(${currentTranslate}px)`;
    }
    animationID = requestAnimationFrame(animation);
  }

  function touchStart(event) {
    isDragging = true;
    startPos = event.type === 'mousedown' ? event.clientX : event.touches[0].clientX;
    prevTranslate = currentTranslate;
    cancelAnimationFrame(animationID);
    track.style.transition = 'none';
  }

  function touchMove(event) {
    if (!isDragging) return;
    event.preventDefault();
    const currentPosition = event.type === 'mousemove' ? event.clientX : event.touches[0].clientX;
    const diff = currentPosition - startPos;
    currentTranslate = prevTranslate + diff;
    track.style.transform = `translateX(${currentTranslate}px)`;
  }

  function touchEnd() {
    isDragging = false;
    track.style.transition = 'transform 0.3s ease-out';
    const totalScroll = items.length * itemWidth;
    while (Math.abs(currentTranslate) >= totalScroll) {
      currentTranslate += totalScroll;
    }
    while (currentTranslate > 0) {
      currentTranslate -= totalScroll;
    }
    track.style.transform = `translateX(${currentTranslate}px)`;
    requestAnimationFrame(animation);
  }

  track.addEventListener('mousedown', touchStart);
  track.addEventListener('mousemove', touchMove);
  track.addEventListener('mouseup', touchEnd);
  track.addEventListener('mouseleave', touchEnd);
  track.addEventListener('touchstart', touchStart);
  track.addEventListener('touchmove', touchMove, { passive: false });
  track.addEventListener('touchend', touchEnd);
  track.addEventListener('contextmenu', e => e.preventDefault());

  requestAnimationFrame(animation);
}


   /**
 * Défilement automatique INFINI des logos partenaires
 * Sans retour visible - effet boucle parfaite
 */

const partnersTrack = document.getElementById('partnersTrack');

// CONFIGURATION
const CONFIG = {
  SPEED_PX_PER_SECOND: 150,     // Vitesse (pixels/seconde)
  PAUSE_ON_HOVER: true,        // Pause au survol
  RESIZE_DEBOUNCE_MS: 100      // Délai redimensionnement
};

// Variables internes
let animationId = null;
let lastTimestamp = 0;
let isHovering = false;
let resizeTimeout = null;
let originalContent = null;
let cloneWidth = 0;

/**
 * Duplique le contenu pour créer l'effet infini
 */
function setupInfiniteScroll() {
  if (!partnersTrack) return;
  
  // Sauvegarder le contenu original
  originalContent = partnersTrack.innerHTML;
  
  // Dupliquer le contenu (créer 2 copies pour l'effet boucle)
  partnersTrack.innerHTML = originalContent + originalContent;
  
  // Optionnel : une 3e copie pour plus de sécurité sur grands écrans
  if (partnersTrack.scrollWidth < window.innerWidth * 3) {
    partnersTrack.innerHTML = originalContent + originalContent + originalContent;
  }
}

/**
 * Vérifie et réinitialise la position pour une boucle infinie
 */
function checkAndLoop() {
  if (!partnersTrack) return;
  
  const halfWidth = partnersTrack.scrollWidth / 2;
  
  // Si on a défilé au-delà de la moitié, on revient au début de la copie
  if (partnersTrack.scrollLeft >= halfWidth) {
    partnersTrack.scrollLeft = partnersTrack.scrollLeft - halfWidth;
  }
  
  // Si on est avant le début (cas rare), on avance
  if (partnersTrack.scrollLeft < 0) {
    partnersTrack.scrollLeft = partnersTrack.scrollLeft + halfWidth;
  }
}

/**
 * Arrête l'animation
 */
function stopPartnerScroll() {
  if (animationId) {
    cancelAnimationFrame(animationId);
    animationId = null;
  }
  lastTimestamp = 0;
}

/**
 * Démarre l'animation infinie
 */
function startPartnerScroll() {
  if (!partnersTrack) return;
  if (isHovering && CONFIG.PAUSE_ON_HOVER) return;
  
  stopPartnerScroll();
  lastTimestamp = 0;
  animationId = requestAnimationFrame(stepScroll);
}

/**
 * Animation pas à pas
 */
function stepScroll(timestamp) {
  if (!partnersTrack) {
    stopPartnerScroll();
    return;
  }
  
  // Pause au survol
  if (isHovering && CONFIG.PAUSE_ON_HOVER) {
    animationId = requestAnimationFrame(stepScroll);
    return;
  }
  
  // Initialisation du timestamp
  if (lastTimestamp === 0) {
    lastTimestamp = timestamp;
    animationId = requestAnimationFrame(stepScroll);
    return;
  }
  
  // Calcul du déplacement
  const delta = Math.min(timestamp - lastTimestamp, 100);
  const distance = (CONFIG.SPEED_PX_PER_SECOND * delta) / 1000;
  
  if (distance > 0) {
    // Déplacer
    partnersTrack.scrollLeft += distance;
    
    // Vérifier et corriger pour la boucle infinie
    checkAndLoop();
  }
  
  lastTimestamp = timestamp;
  animationId = requestAnimationFrame(stepScroll);
}

/**
 * Gestionnaires d'événements
 */
function handleMouseEnter() {
  isHovering = true;
  partnersTrack.classList.add('partner-hover');
}

function handleMouseLeave() {
  isHovering = false;
  partnersTrack.classList.remove('partner-hover');
  if (!animationId) {
    startPartnerScroll();
  }
}

/**
 * Gestion redimensionnement
 */
function handleResize() {
  if (resizeTimeout) clearTimeout(resizeTimeout);
  
  resizeTimeout = setTimeout(() => {
    if (partnersTrack && !isHovering) {
      // Recalculer la position pour éviter les décalages
      const currentPosition = partnersTrack.scrollLeft;
      setupInfiniteScroll(); // Recrée le contenu dupliqué
      partnersTrack.scrollLeft = currentPosition;
      checkAndLoop();
      startPartnerScroll();
    }
  }, CONFIG.RESIZE_DEBOUNCE_MS);
}

/**
 * Nettoyage complet
 */
function destroyPartnerScroll() {
  stopPartnerScroll();
  
  if (partnersTrack) {
    partnersTrack.removeEventListener('mouseenter', handleMouseEnter);
    partnersTrack.removeEventListener('mouseleave', handleMouseLeave);
    
    // Restaurer le contenu original
    if (originalContent) {
      partnersTrack.innerHTML = originalContent;
    }
  }
  
  if (resizeTimeout) {
    clearTimeout(resizeTimeout);
    resizeTimeout = null;
  }
  
  window.removeEventListener('resize', handleResize);
}

// ========== INITIALISATION ==========
if (partnersTrack) {
  // Configuration CSS
  partnersTrack.style.overflowX = 'auto';
  partnersTrack.style.overflowY = 'hidden';
  partnersTrack.style.whiteSpace = 'nowrap';
  partnersTrack.style.scrollBehavior = 'auto';
  
  // Mettre en place le duplicata pour l'effet infini
  setupInfiniteScroll();
  
  // Position initiale au début
  partnersTrack.scrollLeft = 0;
  
  // Écouteurs d'événements
  partnersTrack.addEventListener('mouseenter', handleMouseEnter);
  partnersTrack.addEventListener('mouseleave', handleMouseLeave);
  window.addEventListener('resize', handleResize);
  
  // Démarrer l'animation
  startPartnerScroll();
  
  // Nettoyage à la fermeture
  window.addEventListener('beforeunload', () => {
    destroyPartnerScroll();
  });
}
