// Consolidated DOMContentLoaded - All functionality
document.addEventListener("DOMContentLoaded", function() {
  // Custom Cursor
  const cursor = document.createElement('div');
  cursor.classList.add('cursor');
  document.body.appendChild(cursor);

  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
    cursor.style.transform = `translate(-50%, -50%) scale(${e.buttons ? 2 : 1})`;
  });

  // Nodes Canvas Network
  const nodesCanvas = document.getElementById('nodes-canvas');
  const nodesCtx = nodesCanvas.getContext('2d');
  let nodesMouse = {x: 0, y: 0};
  
  function resizeNodesCanvas() {
    nodesCanvas.width = window.innerWidth;
    nodesCanvas.height = window.innerHeight;
  }
  resizeNodesCanvas();
  window.addEventListener('resize', resizeNodesCanvas);

  const nodeCount = 80;
  const maxNodeDistance = 150;
  const nodes = [];
  
  class Node {
    constructor() {
      this.x = Math.random() * nodesCanvas.width;
      this.y = Math.random() * nodesCanvas.height;
      this.vx = (Math.random() - 0.5) * 0.5;
      this.vy = (Math.random() - 0.5) * 0.5;
      this.radius = Math.random() * 3 + 1;
      this.hue = Math.random() * 60 + 50;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      
      if (this.x < 0 || this.x > nodesCanvas.width) this.vx *= -1;
      if (this.y < 0 || this.y > nodesCanvas.height) this.vy *= -1;
      
      // Mouse repulsion
      const dx = nodesMouse.x - this.x;
      const dy = nodesMouse.y - this.y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (dist < 100) {
        this.vx += dx * 0.02;
        this.vy += dy * 0.02;
      }
    }
    draw() {
      nodesCtx.save();
      nodesCtx.globalAlpha = 0.8;
      nodesCtx.fillStyle = `hsl(${this.hue}, 70%, 60%)`;
      nodesCtx.shadowColor = `hsl(${this.hue}, 70%, 60%)`;
      nodesCtx.shadowBlur = 15;
      nodesCtx.beginPath();
      nodesCtx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      nodesCtx.fill();
      nodesCtx.restore();
    }
  }

  for (let i = 0; i < nodeCount; i++) {
    nodes.push(new Node());
  }

  function connectNodes() {
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < maxNodeDistance) {
          nodesCtx.strokeStyle = `hsla(${nodes[i].hue}, 70%, 60%, ${1 - distance / maxNodeDistance})`;
          nodesCtx.lineWidth = 1 - distance / maxNodeDistance;
          nodesCtx.shadowColor = `hsla(${nodes[i].hue}, 70%, 60%, 0.3)`;
          nodesCtx.shadowBlur = 5;
          nodesCtx.beginPath();
          nodesCtx.moveTo(nodes[i].x, nodes[i].y);
          nodesCtx.lineTo(nodes[j].x, nodes[j].y);
          nodesCtx.stroke();
        }
      }
    }
  }

  function animateNodes() {
    nodesCtx.fillStyle = 'rgba(10, 10, 10, 0.1)';
    nodesCtx.fillRect(0, 0, nodesCanvas.width, nodesCanvas.height);
    
    nodes.forEach(node => {
      node.update();
      node.draw();
    });
    
    connectNodes();
    requestAnimationFrame(animateNodes);
  }
  animateNodes();

  nodesCanvas.addEventListener('mousemove', (e) => {
    nodesMouse.x = e.clientX;
    nodesMouse.y = e.clientY;
  });

  // Stat Counters
  const counters = document.querySelectorAll('.counter');
  const speed = 100;

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.target);
        const updateCounter = () => {
          const current = parseInt(entry.target.textContent);
          const increment = target / speed;
          if (current < target) {
            entry.target.textContent = Math.ceil(current + increment) + (target > 1000 ? '+' : '');
            setTimeout(updateCounter, 20);
          } else {
            entry.target.textContent = target + (target > 1000 ? '+' : '');
          }
        };
        updateCounter();
        counterObserver.unobserve(entry.target);
      }
    });
  });

  counters.forEach(counter => counterObserver.observe(counter));

  // Hero typing animation
  const heroTitle = document.querySelector('.hero-content h1');
  if (heroTitle) {
    const fullText = 'Do Not Trust Your Luck,Trust Only The Training and Skills You Learn Here';
    let i = 0;
    heroTitle.innerHTML = '';
    const typeWriter = () => {
      if (i < fullText.length) {
        heroTitle.innerHTML += fullText.charAt(i);
        i++;
        setTimeout(typeWriter, 80);
      } else {
        // Cursor blink effect
        const cursor = document.createElement('span');
        cursor.style.cssText = 'animation: blink 1s infinite; opacity: 1;';
        heroTitle.appendChild(cursor);
      }
    };
    typeWriter();
  }

  // Mobile menu toggle
  const mobileBtn = document.querySelector('.mobile-menu-btn');
  const nav = document.querySelector('.nav');
  if (mobileBtn && nav) {
    mobileBtn.addEventListener('click', () => {
      mobileBtn.classList.toggle('active');
      nav.classList.toggle('active');
    });

    // Close menu on nav link click
    document.querySelectorAll('.nav a').forEach(link => {
      link.addEventListener('click', () => {
        mobileBtn.classList.remove('active');
        nav.classList.remove('active');
      });
    });
  }

  // Testimonials carousel
  const testimonials = document.querySelectorAll(".testimonial");
  let currentTestimonial = 0;

  function showTestimonial(index) {
    testimonials.forEach(t => t.classList.remove("active"));
    testimonials[index].classList.add("active");
  }

  function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
  }

  function prevTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    showTestimonial(currentTestimonial);
  }

  showTestimonial(0);
  const nextBtn = document.getElementById("next-testimonial");
  const prevBtn = document.getElementById("prev-testimonial");
  if (nextBtn) nextBtn.addEventListener("click", nextTestimonial);
  if (prevBtn) prevBtn.addEventListener("click", prevTestimonial);
  setInterval(nextTestimonial, 5000);

  // Placement carousel
  const carouselTrack = document.getElementById("carouselTrack");
  if (carouselTrack) carouselTrack.style.animation = "scroll 30s linear infinite";

  // Contact form
  const contactForm = document.querySelector(".contact-form form");
  if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
      e.preventDefault();
      const name = this.querySelector("input[type='text']").value;
      const email = this.querySelector("input[type='email']").value;
      const message = this.querySelector("textarea").value;
      if (name && email && message) {
        alert(`Thank you ${name}! Message received.`);
        this.reset();
      } else {
        alert("Please fill all fields");
      }
    });
  }
});

// Enhanced navbar smooth scroll with animations
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    const targetId = this.getAttribute("href");
    if (targetId === "#") return;

    const target = document.querySelector(targetId);
    if (target) {
      // Add active class to clicked link
      document.querySelectorAll('.nav a').forEach(link => link.classList.remove('active'));
      this.classList.add('active');
      
      // Smooth scroll with offset
      target.scrollIntoView({ 
        behavior: "smooth", 
        block: "start" 
      });
      
      // Trigger section animation
      target.classList.add('visible');
      setTimeout(() => {
        target.querySelectorAll('.section-content > *').forEach((el, i) => {
          setTimeout(() => el.classList.add('animate-in'), i * 100);
        });
      }, 300);
    }
  });
});

// Button ripple effect
document.querySelectorAll(".btn-primary, .btn-secondary").forEach(button => {
  button.addEventListener("click", function(e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const ripple = document.createElement("div");
    ripple.className = "ripple";
    ripple.style.left = x + "px";
    ripple.style.top = y + "px";
    this.style.position = "relative";
    this.style.overflow = "hidden";
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// Single scroll observer for sections + navbar + header
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px"
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// Observe sections
document.querySelectorAll('.section').forEach(section => {
  observer.observe(section);
});

// Navbar active state + header effect (scroll event)
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      const scrollX = window.pageXOffset;

      // Parallax effect on sections
      document.querySelectorAll('.section').forEach((section, index) => {
        const speed = 0.015 + (index * 0.005);
        const yMove = scrollY * speed;
        const xMove = scrollX * 0.01;
        section.style.transform = `translate3d(${-xMove}px, ${-yMove}px, 0)`;
      });
      
      // Header scrolled class
      const header = document.querySelector('.header');
      if (scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      
      // Navbar active
      let current = '';
      document.querySelectorAll('section[id]').forEach(section => {
        if (scrollY >= section.offsetTop - 100) {
          current = section.getAttribute('id');
        }
      });
      
      document.querySelectorAll('.nav a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });
      
      ticking = false;
    });
    ticking = true;
  }
});

// Single ripple CSS injection
if (!document.querySelector('#ripple-styles')) {
  const style = document.createElement('style');
  style.id = 'ripple-styles';
  style.textContent = `
    .ripple {
      position: absolute;
      width: 20px;
      height: 20px;
      background: rgba(255,255,255,0.6);
      border-radius: 50%;
      transform: scale(0);
      animation: ripple-expand 0.6s linear;
      pointer-events: none;
    }
    @keyframes ripple-expand {
      to {
        transform: scale(4);
        opacity: 0;
      }
    }
    .nav a.active {
      color: #1a73e8;
    }
  `;
  document.head.appendChild(style);
}


// Header scroll effect
let lastScrollTop = 0;
const header = document.querySelector(".header");

window.addEventListener("scroll", function () {
  let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

  if (scrollTop > 50) {
    header.style.boxShadow = "0 5px 20px rgba(0, 0, 0, 0.15)";
  } else {
    header.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
  }

  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// Add CSS animation for ripple effect
const style = document.createElement("style");
style.textContent = `
  @keyframes ripple-expand {
    from {
      width: 20px;
      height: 20px;
      opacity: 1;
    }
    to {
      width: 200px;
      height: 200px;
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Contact form submission
document.addEventListener("DOMContentLoaded", function () {
  const contactForm = document.querySelector(".contact-form form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      
      const name = this.querySelector("input[type='text']").value;
      const email = this.querySelector("input[type='email']").value;
      const message = this.querySelector("textarea").value;

      if (name && email && message) {
        alert(`Thank you ${name}! Your message has been received. We will contact you at ${email} soon.`);
        this.reset();
      } else {
        alert("Please fill in all fields");
      }
    });
  }
});

// Navbar active state on scroll
window.addEventListener("scroll", function () {
  let current = "";
  
  document.querySelectorAll("section").forEach((section) => {
    const sectionTop = section.offsetTop;
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  document.querySelectorAll(".nav a").forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").slice(1) === current) {
      link.classList.add("active");
    }
  });
});

// Add active state styling
const navStyle = document.createElement("style");
navStyle.textContent = `
  .nav a.active {
    color: #1a73e8;
    border-bottom: 2px solid #1a73e8;
    padding-bottom: 0.3rem;
  }
`;
document.head.appendChild(navStyle);
