// Future Dev Blueprint - Main JavaScript
// Handles scroll reveals, pillar interactions, and interactive demo

(function() {
  'use strict';

  // ============================================
  // Scroll Reveal Animation
  // ============================================
  function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    
    if (!reveals.length) return;

    // Check if IntersectionObserver is supported
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            // Optional: stop observing after it's visible
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      });

      reveals.forEach(reveal => observer.observe(reveal));
    } else {
      // Fallback: show all immediately
      reveals.forEach(reveal => reveal.classList.add('is-visible'));
    }
  }

  // ============================================
  // Pillar Card Expand/Collapse
  // ============================================
  function initPillarCards() {
    const pillarCards = document.querySelectorAll('.pillar-card');
    if (!pillarCards.length) return;

    // Check if mobile (simple heuristic)
    const isMobile = window.matchMedia('(max-width: 800px)').matches;

    pillarCards.forEach(card => {
      if (isMobile) {
        // Mobile: click to toggle
        card.addEventListener('click', function() {
          const isExpanded = this.getAttribute('aria-expanded') === 'true';
          
          if (isExpanded) {
            // If already expanded, just close it
            this.setAttribute('aria-expanded', 'false');
          } else {
            // Close all cards first
            pillarCards.forEach(c => {
              c.setAttribute('aria-expanded', 'false');
            });
            // Then expand clicked card
            this.setAttribute('aria-expanded', 'true');
          }
        });
      } else {
        // Desktop: hover to expand
        card.addEventListener('mouseenter', function() {
          // Close all cards
          pillarCards.forEach(c => {
            c.setAttribute('aria-expanded', 'false');
          });
          
          // Expand hovered card
          this.setAttribute('aria-expanded', 'true');
        });

        // Keep first card expanded by default on desktop
        if (card.dataset.pillar === '1') {
          card.setAttribute('aria-expanded', 'true');
        }
      }

      // Keyboard support
      card.setAttribute('tabindex', '0');
      card.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const isExpanded = this.getAttribute('aria-expanded') === 'true';
          pillarCards.forEach(c => {
            c.setAttribute('aria-expanded', 'false');
          });
          this.setAttribute('aria-expanded', !isExpanded);
        }
      });
    });
  }

  // ============================================
  // Interactive Demo Widget
  // ============================================
  const DEMO_CONFIG = {
    percentages: {
      none: [10, 10, 15, 30, 15, 20],
      medium: [15, 12, 20, 22, 10, 21],
      high: [18, 15, 22, 16, 8, 21]
    },
    pillarNames: [
      'Understand problem',
      'Tune requirements',
      'Decide architecture',
      'Design modules',
      'Pick patterns',
      'Test plans'
    ],
    summaries: {
      none: 'Without AI, most of your hour disappears into implementation and rework. There\'s little space left for architecture, requirements, and test strategy.',
      medium: 'With a bit of AI help, code and test drafting speed up. You can reclaim time for architecture decisions and better test planning.',
      high: 'With strong AI assist, you still review and decide—but far more of your hour goes into understanding, scoping, and shaping the system instead of raw typing.'
    }
  };

  let demoState = {
    minutes: 60,
    level: 'medium'
  };

  function calculateAllocation(minutes, level) {
    const percentages = DEMO_CONFIG.percentages[level];
    const allocations = percentages.map(pct => Math.round(minutes * pct / 100));
    
    // Ensure sum equals total (adjust last item if needed)
    const sum = allocations.reduce((a, b) => a + b, 0);
    const diff = minutes - sum;
    if (diff !== 0) {
      allocations[allocations.length - 1] += diff;
    }

    return allocations.map((mins, idx) => ({
      minutes: mins,
      percentage: percentages[idx],
      name: DEMO_CONFIG.pillarNames[idx]
    }));
  }

  function updateDemoVisualization() {
    const allocations = calculateAllocation(demoState.minutes, demoState.level);
    const segments = document.querySelectorAll('.bar-segment');
    const legend = document.getElementById('allocation-legend');
    const summary = document.getElementById('demo-summary');

    if (!segments.length || !legend || !summary) return;

    // Update bar segments
    segments.forEach((segment, idx) => {
      const alloc = allocations[idx];
      const widthPercent = (alloc.minutes / demoState.minutes) * 100;
      segment.style.width = `${widthPercent}%`;
      segment.setAttribute('aria-label', `${alloc.name}: ${alloc.minutes} min (${alloc.percentage}%)`);
      
      // Update label if visible
      const label = segment.querySelector('.segment-label');
      if (label && widthPercent > 8) {
        label.textContent = alloc.name.split(' ')[0]; // Short name
      } else if (label) {
        label.textContent = '';
      }
    });

    // Update legend
    legend.innerHTML = allocations.map((alloc, idx) => {
      return `<span class="allocation-legend-item" data-pillar="${idx + 1}">
        ${alloc.name} · ${alloc.minutes} min (${alloc.percentage}%)
      </span>`;
    }).join('');

    // Update summary
    summary.textContent = DEMO_CONFIG.summaries[demoState.level];
  }

  function initDemoWidget() {
    const timeSlider = document.getElementById('time-slider');
    const timeValue = document.getElementById('time-value');
    const aiButtons = document.querySelectorAll('.ai-level-btn');

    if (!timeSlider || !timeValue) return;

    // Initialize
    updateDemoVisualization();

    // Time slider handler
    timeSlider.addEventListener('input', function() {
      demoState.minutes = parseInt(this.value, 10);
      timeValue.textContent = `${demoState.minutes} min`;
      updateDemoVisualization();
    });

    // AI level button handlers
    aiButtons.forEach(btn => {
      btn.addEventListener('click', function() {
        const level = this.dataset.level;
        
        // Update button states
        aiButtons.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        
        this.classList.add('active');
        this.setAttribute('aria-pressed', 'true');
        
        // Update state and visualization
        demoState.level = level;
        updateDemoVisualization();
      });

      // Keyboard support
      btn.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.click();
        }
      });
    });
  }

  // ============================================
  // Smooth Scroll for CTA Button
  // ============================================
  function initSmoothScroll() {
    const ctaButton = document.querySelector('.cta-button');
    const demoSection = document.getElementById('demo');

    if (ctaButton && demoSection) {
      ctaButton.addEventListener('click', function(e) {
        e.preventDefault();
        demoSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      });
    }
  }

  // ============================================
  // Initialize Everything
  // ============================================
  function init() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
      return;
    }

    initScrollReveal();
    initPillarCards();
    initDemoWidget();
    initSmoothScroll();
  }

  // Start initialization
  init();

})();

