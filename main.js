<script>
    // 1. Music Logic: Browsers block auto-play until the user clicks something.
    document.body.addEventListener('click', () => {
        const music = document.getElementById('bgMusic');
        music.volume = 0.2; // Set volume to 20%
        music.play();
    }, { once: true });

    // 2. The "Running Away" Button Logic
    function moveNoButton() {
        const btn = document.getElementById('noBtn');
        
        // Calculate a random position within the screen boundaries
        // window.innerWidth/Height is the screen size
        // btn.offsetWidth/Height is the button size
        const x = Math.random() * (window.innerWidth - btn.offsetWidth);
        const y = Math.random() * (window.innerHeight - btn.offsetHeight);
        
        btn.style.left = x + 'px';
        btn.style.top = y + 'px';
    }

    // 3. The "Forgiveness" Logic
    function forgive() {
        // Hide the question and buttons
        document.getElementById('question').style.display = 'none';
        document.getElementById('btnContainer').style.display = 'none';
        
        // Show the sweet success message
        document.getElementById('message').style.display = 'block';
        
        // Change the bears to hugging bears and start the pulsing animation
        const bearSection = document.getElementById('bearSection');
        bearSection.classList.add('hugging');
        bearSection.innerHTML = "🐻🤗🐻";

        // Trigger a "burst" of extra hearts
        for(let i=0; i<30; i++) {
            setTimeout(createHeart, i * 100);
        }
    }

    // 4. Heart Animation Logic
    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.innerHTML = '❤️';
        
        // Random horizontal position (0 to 100% of screen width)
        heart.style.left = Math.random() * 100 + 'vw';
        
        // Random speed for the heart to float up
        heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
        
        document.body.appendChild(heart);
        
        // Remove heart from the code after it floats off-screen to save memory
        setTimeout(() => { heart.remove(); }, 5000);
    }

    // Continuously create hearts every 500ms
    setInterval(createHeart, 500);
   
    .bear-gif {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 15px;
}

</script>