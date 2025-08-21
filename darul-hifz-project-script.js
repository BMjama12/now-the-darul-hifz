document.getElementById('addtocart').addEventListener('click', function() {
    const button = this;
    const cart = document.getElementById('cart');
    const cartTotal = parseInt(cart.getAttribute('data-totalitems')) + 1;
    
    button.classList.add('sendtocart');
    setTimeout(() => {
        button.classList.remove('sendtocart');
        cart.setAttribute('data-totalitems', cartTotal);
        cart.classList.add('shake');
        setTimeout(() => cart.classList.remove('shake'), 500);
    }, 1000);
});


// this is for thme changer / light-dark-theme
function applyTheme(theme) {
    if (theme === 'dark') {
        document.body.classList.add('dark-theme');
    } else {
        document.body.classList.remove('dark-theme');
    }
}

// Function to toggle the theme and save the preference
function toggleTheme() {
    const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
    localStorage.setItem('theme', newTheme); // Save the new theme to localStorage
}

// Event listener for the button
document.getElementById('theme-toggle').addEventListener('click', toggleTheme);

// On page load, apply the saved theme from localStorage
document.addEventListener('DOMContentLoaded', function() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        applyTheme(savedTheme);
    }
});

// end of theme chenger

// another one!!

$(document).on('scroll', function() {
    var scrollDistance = $(this).scrollTop();
    if (scrollDistance > 100) {
      $('.scroll-to-top').fadeIn();
    } else {
      $('.scroll-to-top').fadeOut();
    }
  });

