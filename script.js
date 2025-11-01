 // Wait for the DOM to be fully loaded
    document.addEventListener('DOMContentLoaded', function() {
      
      // Navbar scroll effect
      const navbar = document.querySelector('.navbar');
      
      window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
        
        // Show/hide scroll to top button
        const scrollToTopBtn = document.querySelector('.scroll-to-top');
        if (window.scrollY > 300) {
          scrollToTopBtn.classList.add('active');
        } else {
          scrollToTopBtn.classList.remove('active');
        }
      });
      
      // Scroll to top functionality
      document.querySelector('.scroll-to-top').addEventListener('click', function() {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      });
      
      // Intersection Observer for scroll animations
      const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      };
      
      const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate');
          }
        });
      }, observerOptions);
      
      // Observe elements for animation
      const elementsToAnimate = document.querySelectorAll(
        '.home .content, .image-section, .social-icons, .social img, ' +
        '.catalog h2, .product-card, .about-text, .about-image, ' +
        '.contact-info, .contact-form, .footer-column, .footer-bottom-content, .copyright'
      );
      
      elementsToAnimate.forEach(el => {
        observer.observe(el);
      });
      
      // Smooth scrolling for navigation links
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
          e.preventDefault();
          
          const targetId = this.getAttribute('href');
          if (targetId === '#') return;
          
          const targetElement = document.querySelector(targetId);
          if (targetElement) {
            window.scrollTo({
              top: targetElement.offsetTop - 80,
              behavior: 'smooth'
            });
          }
        });
      });
      
      // Animate home section immediately on load
      setTimeout(function() {
        document.querySelector('.home .content').classList.add('animate');
        document.querySelector('.image-section').classList.add('animate');
      }, 300);
    });