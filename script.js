// Select the hamburger button and the navigation links list
const mobileMenuButton = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');
const navItems = document.querySelectorAll('.nav-links a'); // Selects all the links

// Toggle the mobile menu
mobileMenuButton.addEventListener('click', function() {
    navLinks.classList.toggle('active');
});

// Close the mobile menu when any link is clicked
navItems.forEach(item => {
    item.addEventListener('click', function() {
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
        }
    });
});

const boardData = {
            reid: {
                name: "Reid",
                role: "President",
                img: "reid.jpg", 
                desc: `"Gives me the opportunity to be a part of the cutting edge of something. It also creates different perspectives, and by tracking and analyzing, you can make better predictions."`
            },
            john: {
                name: "John",
                role: "General Coordinator",
                img: "john.jpg", 
                desc: `"Being able to be part of a community that works with data and logic. It offers new ways to think that connect to the workforce. You meet people in the career, see what the job is like, and start building a network."`
            },
            jaci: {
                name: "Jaci",
                role: "General Coordinator",
                img: "jaci.jpg", 
                desc: `"I like how MIS/BA connects logic with data and helps turn information into predictions and decisions. I also like how so many companies use analytics, because it broadens my career possibilities."`
            },
            haley: {
                name: "Haley",
                role: "Vice President",
                img: "haley.jpg", 
                desc: `"I'm especially interested in how it connects to the human side of business, like in HR, where data can be used to understand people better and improve the workplace."`
            }
        };
        
    