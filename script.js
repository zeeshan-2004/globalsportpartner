document.addEventListener('DOMContentLoaded', () => {

    // Feedback Slider Logic
    const track = document.getElementById('testimonial-track');
    const btnUp = document.getElementById('btn-up');
    const btnDown = document.getElementById('btn-down');
    
    if (track && btnUp && btnDown) {
        const cards = track.querySelectorAll('.testi-card');
        if(cards.length > 0) {
            // Clone cards for infinite loop
            cards.forEach(card => {
                const clone = card.cloneNode(true);
                track.appendChild(clone);
            });
            
            let currentIndex = 0;
            const originalCount = cards.length;
            
            function updateSlider(animate = true) {
                if (window.innerWidth <= 768) return;
                
                const cardHeight = track.children[0].offsetHeight;
                const gap = 20; 
                const moveAmount = cardHeight + gap;
                
                if (animate) {
                    track.style.transition = 'transform 0.5s ease-in-out';
                } else {
                    track.style.transition = 'none';
                }
                
                track.style.transform = `translateY(-${currentIndex * moveAmount}px)`;
            }
            
            function moveDown() {
                if (window.innerWidth <= 768) return;
                currentIndex++;
                updateSlider();
                
                if (currentIndex >= originalCount) {
                    setTimeout(() => {
                        currentIndex = 0;
                        updateSlider(false);
                    }, 500);
                }
            }
            
            function moveUp() {
                if (window.innerWidth <= 768) return;
                if (currentIndex <= 0) {
                    currentIndex = originalCount;
                    updateSlider(false);
                    // Force reflow
                    track.offsetHeight;
                }
                currentIndex--;
                updateSlider();
            }
            
            btnDown.addEventListener('click', moveDown);
            btnUp.addEventListener('click', moveUp);
            
            let autoScroll = setInterval(moveDown, 4000);
            
            track.parentElement.parentElement.addEventListener('mouseenter', () => clearInterval(autoScroll));
            track.parentElement.parentElement.addEventListener('mouseleave', () => {
                autoScroll = setInterval(moveDown, 4000);
            });
            
            window.addEventListener('resize', () => {
                if(window.innerWidth > 768) {
                    updateSlider(false);
                } else {
                    track.style.transform = 'none';
                }
            });
        }
    }


    // Video Experience Logic
    const videoDataArray = [
        { src: './vedio-2.png', title: 'THE GSP <span style="color: var(--accent-green);">SCOUTING</span>' },
        { src: './vedio-4.png', title: 'THE GSP <span style="color: var(--accent-green);">NEGOTIATION</span>' },
        { src: './vedio-3.png', title: 'THE GSP <span style="color: var(--accent-green);">TRIUMPH</span>' }
    ];

    const thumbCards = document.querySelectorAll('.thumb-card');
    const mainPoster = document.getElementById('main-video-poster');
    const mainTitle = document.getElementById('main-title-text');
    const videoWrapper = document.getElementById('video-wrapper');
    const pauseBtn = document.getElementById('pause-btn');

    if (thumbCards.length > 0 && mainPoster && mainTitle) {
        
        if (videoWrapper && pauseBtn) {
            videoWrapper.addEventListener('click', () => {
                if (mainPoster.paused) {
                    mainPoster.play();
                    pauseBtn.innerHTML = '<div class="pause-icon-bars"></div>';
                    pauseBtn.style.opacity = '0'; // Hide when playing
                } else {
                    mainPoster.pause();
                    pauseBtn.innerHTML = '<div class="play-icon-triangle"></div>';
                    pauseBtn.style.opacity = '1'; // Show when paused
                }
            });
        }

        thumbCards.forEach(card => {
            card.addEventListener('click', () => {
                // Remove active from all
                thumbCards.forEach(c => c.classList.remove('active-thumb'));
                // Add active to clicked
                card.classList.add('active-thumb');
                
                // Update main content instantly
                const idx = parseInt(card.getAttribute('data-index'));
                mainPoster.poster = videoDataArray[idx].src;
                mainTitle.innerHTML = videoDataArray[idx].title;
                
                // Restart video
                mainPoster.pause();
                mainPoster.currentTime = 0;
                let playPromise = mainPoster.play();
                if (playPromise !== undefined) {
                    playPromise.then(() => {
                        if(pauseBtn) {
                            pauseBtn.innerHTML = '<div class="pause-icon-bars"></div>';
                            pauseBtn.style.opacity = '0';
                        }
                    }).catch(error => {
                        if(pauseBtn) {
                            pauseBtn.innerHTML = '<div class="play-icon-triangle"></div>';
                            pauseBtn.style.opacity = '1';
                        }
                    });
                }
                mainTitle.parentElement.style.display = 'block';
            });
        });
        
        // Trigger click on first thumbnail to set default active state
        thumbCards[0].click();
    }


    // Elite Solutions Slider
    const tabItems = document.querySelectorAll('.tab-item');
    const sliderTrack = document.getElementById('slider-track');
    
    if (tabItems.length > 0 && sliderTrack) {
        const contentArea = sliderTrack.parentElement;
        tabItems.forEach(tab => {
            tab.addEventListener('click', () => {
                tabItems.forEach(t => t.classList.remove('active-tab'));
                tab.classList.add('active-tab');
                
                const index = parseInt(tab.getAttribute('data-index'), 10);
                if (window.innerWidth <= 767) {
                    sliderTrack.style.transform = 'none';
                    const targetCard = sliderTrack.children[index];
                    if (targetCard) {
                        targetCard.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                    }
                } else {
                    sliderTrack.style.transform = `translateX(-${index * 100}%)`;
                }
            });
        });
    }

    // Mobile Nav Toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');

    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
        if(navLinks.classList.contains('active')) {
            mobileToggle.innerHTML = '&#10005;'; // Close icon
        } else {
            mobileToggle.innerHTML = '&#9776;'; // Hamburger icon
        }
    });

    // Close nav when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            document.body.classList.remove('no-scroll');
            mobileToggle.innerHTML = '&#9776;';
        });
    });

    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Formspree Handling Function
    function setupForm(formId, successId) {
        var form = document.getElementById(formId);
        if (!form) return;
        
        form.addEventListener("submit", function(e) {
          e.preventDefault();
          
          var btn = form.querySelector("button[type='submit']");
          var originalText = btn.innerHTML;
          
          // Loading state
          btn.innerHTML = 'Sending... <svg style="animation: spin 1s linear infinite; display: inline-block; vertical-align: middle; margin-left: 5px;" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="2" x2="12" y2="6"></line><line x1="12" y1="18" x2="12" y2="22"></line><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line><line x1="2" y1="12" x2="6" y2="12"></line><line x1="18" y1="12" x2="22" y2="12"></line><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line></svg>';
          btn.style.opacity = '0.7';
          btn.style.cursor = 'not-allowed';
          btn.disabled = true;
          
          var data = new FormData(form);
          fetch(form.action, {
            method: form.method,
            body: data,
            headers: { 'Accept': 'application/json' }
          }).then(function(response) {
            if (response.ok) {
              form.reset();
              document.getElementById(successId).style.display = "block";
              
              btn.innerHTML = originalText;
              btn.style.opacity = '1';
              btn.style.cursor = 'pointer';
              btn.disabled = false;
              
              // Hide success message after 5 seconds
              setTimeout(function() {
                document.getElementById(successId).style.display = "none";
              }, 5000);
            } else {
              response.json().then(function(data) {
                if (Object.hasOwn(data, 'errors')) {
                  alert(data["errors"].map(function(err) { return err["message"]; }).join(", "));
                } else {
                  alert("Oops! There was a problem submitting your form");
                }
              });
              btn.innerHTML = originalText;
              btn.style.opacity = '1';
              btn.style.cursor = 'pointer';
              btn.disabled = false;
            }
          }).catch(function(error) {
            alert("Oops! There was a problem submitting your form");
            btn.innerHTML = originalText;
            btn.style.opacity = '1';
            btn.style.cursor = 'pointer';
            btn.disabled = false;
          });
        });
      }
  
      setupForm('contact-form', 'contact-success');
      setupForm('newsletter-form', 'newsletter-success');


    // Mobile Feedback Slider Controls
    const mobBtnPrev = document.getElementById('mob-btn-prev');
    const mobBtnNext = document.getElementById('mob-btn-next');
    const mobTrack = document.querySelector('.mobile-slider-track');
    
    if (mobBtnPrev && mobBtnNext && mobTrack) {
        mobBtnPrev.addEventListener('click', () => {
            // Scroll left by the width of one card + gap (roughly 85vw + 15px)
            mobTrack.scrollBy({ left: -(window.innerWidth * 0.85 + 15), behavior: 'smooth' });
        });
        mobBtnNext.addEventListener('click', () => {
            // Scroll right
            mobTrack.scrollBy({ left: (window.innerWidth * 0.85 + 15), behavior: 'smooth' });
        });
    }

});
