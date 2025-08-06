// ======== Slider Code Start ======== //
$('.product_slider').slick({
    dots: false,
    infinite: true,
    speed: 800,
    slidesToShow: 4.2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    cssEase: 'cubic-bezier(0.7, 0, 0.3, 1)',
    prevArrow: $('.custom-prev'),
    nextArrow: $('.custom-next'),
    responsive: [
        {
            breakpoint: 1200,
            settings: {
                slidesToShow: 4.3,
            }
        },
        {
            breakpoint: 992,
            settings: {
                slidesToShow: 3,
            }
        },
        {
            breakpoint: 767,
            settings: {
                slidesToShow: 2,
                centerMode: true,
                centerPadding: '0px',
            }
        },
        {
            breakpoint: 575,
            settings: {
                slidesToShow: 1,
                centerMode: true,
                centerPadding: '0px',
            }
        },
    ]
});

$('.testimonials_slider').slick({
    dots: true,
    infinite: true,
    arrows: false,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    cssEase: 'cubic-bezier(0.7, 0, 0.3, 1)',
});


// ============ Header Cart Code Start =============== //

const cartIcon = document.getElementById('cartIcon');
const cartDropdown = document.getElementById('cartDropdown');
const closeIcon = document.querySelector('.img'); // <-- cross icon wali div

// Toggle dropdown on click
cartIcon.addEventListener('click', function () {
    cartDropdown.classList.toggle('active');
});

// Close dropdown on outside click
document.addEventListener('click', function (e) {
    if (
        !cartIcon.contains(e.target) &&
        !cartDropdown.contains(e.target) &&
        !closeIcon.contains(e.target) // <-- isko bhi check karen
    ) {
        cartDropdown.classList.remove('active');
    }
});

// ✅ Close on cross icon click
closeIcon.addEventListener('click', function () {
    cartDropdown.classList.remove('active');
});
const plusBtn = document.getElementById('plus');
const minusBtn = document.getElementById('minus');
const quantityEl = document.getElementById('quantity');
const subtotalEl = document.getElementById('subtotal');
const deleteBtn = document.querySelector('.delete_btn button');
const cartContent = document.querySelector('.cart_content');
const emptyCart = document.querySelector('.empty_cart');
const cartItems = document.getElementById('cart_items')

let quantity = 1;
const itemPrice = 8.95;

function updateDisplay() {
    quantityEl.textContent = quantity.toString().padStart(2, '0');
    const subtotal = (itemPrice * quantity).toFixed(2);
    subtotalEl.textContent = subtotal;
}

plusBtn.addEventListener('click', () => {
    quantity++;
    updateDisplay();
});

minusBtn.addEventListener('click', () => {
    if (quantity > 1) {
        quantity--;
        updateDisplay();
    }
});

deleteBtn.addEventListener('click', () => {
    if (quantity > 0) {
        quantity = 0;
        updateDisplay();
        cartItems.textContent = 0
    }

    cartContent.style.display = 'none';
    emptyCart.style.display = 'block';
});

updateDisplay();

// ============ Header Cart Code End ==================== //


// Counter Code Start
function animateCounter(element, start, end, duration) {
    let startTime = null;

    function update(currentTime) {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value.toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

window.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll('.counter-number');

    const observerOptions = {
        root: null,
        threshold: 0.5,
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const endValue = parseInt(counter.getAttribute('data-target'));

                if (!counter.classList.contains('animated')) {
                    animateCounter(counter, 0, endValue, 2000);
                    counter.classList.add('animated');
                }

                observer.unobserve(counter);
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        observer.observe(counter);
    });
});

// ======== Inner Product Tumbnale Code ======== //
const thumbnails = document.querySelectorAll('.thumbnail');
const mainImage = document.getElementById('mainImage');

thumbnails.forEach(thumbnail => {
    thumbnail.addEventListener('mouseenter', () => {
        mainImage.src = thumbnail.src;
        console.log("Working");

    });
});

// ======== Inner Product Tumbnale Code ======== //

// ============================================== //
const colors = document.querySelectorAll('.color');
const productColorImage = document.getElementById('mainImage');
const innerImages = document.querySelectorAll('.inner-img');

colors.forEach(color => {
    color.addEventListener('click', () => {
        const newMainImage = color.getAttribute('data-image');
        const innerImagesData = JSON.parse(color.getAttribute('data-inner'));

        // Update main image
        productColorImage.src = newMainImage;

        // Update inner images
        innerImages.forEach((img, index) => {
            img.src = innerImagesData[index] || '';
        });

        // Remove 'active' class from all colors
        colors.forEach(c => c.classList.remove('active'));

        // Add 'active' class to clicked one
        color.classList.add('active');
    });
});
// ============================================= //

// ======== Sizes Code Start ======== //

const sizes = document.querySelectorAll('.inner_size');
const selectedSize = document.getElementById('selectedSize');

sizes.forEach(size => {
    size.addEventListener('click', () => {
        // Sab pehle ke active class hata do
        sizes.forEach(s => s.classList.remove('active'));

        // Jispe click hua usko active karo
        size.classList.add('active');

        // Selected size ko update karo
        selectedSize.textContent = size.textContent.trim();
    });
});

// ======== Sizes Code End ======== //

// ======== Service Inner Page DropDown Code Start ======== //
document.addEventListener("DOMContentLoaded", function () {
    const dropdownButtons = document.querySelectorAll(".dropdown-btn");

    dropdownButtons.forEach(function (button) {
        button.addEventListener("click", function (event) {
            event.stopPropagation();

            // Close all open dropdowns first
            document.querySelectorAll(".dropdown-content.show").forEach(function (openDropdown) {
                if (openDropdown !== button.nextElementSibling) {
                    openDropdown.classList.remove("show");
                }
            });

            // Toggle this dropdown
            const dropdown = button.nextElementSibling;
            dropdown.classList.toggle("show");
        });
    });

    // Close dropdowns on outside click
    window.addEventListener("click", function () {
        document.querySelectorAll(".dropdown-content.show").forEach(function (dropdown) {
            dropdown.classList.remove("show");
        });
    });
});

// ======== Service Inner Page DropDown Code End ======== //


// ======== Service Inner Page Comments Like Or Dislike Code Start ======== //

document.querySelectorAll(".comments").forEach(comment => {
    let liked = false;
    let disliked = false;

    const likeIcon = comment.querySelector(".like-icon");
    const dislikeIcon = comment.querySelector(".dislike-icon");

    const likeCount = comment.querySelector(".like-count");
    const dislikeCount = comment.querySelector(".dislike-count");

    const likeContainer = comment.querySelector(".like-container");
    const dislikeContainer = comment.querySelector(".dislike-container");

    const toggleVisibility = () => {
        likeContainer.style.display = parseInt(likeCount.textContent) <= 0 ? "none" : "flex";
        dislikeContainer.style.display = parseInt(dislikeCount.textContent) <= 0 ? "none" : "flex";
    };

    toggleVisibility();

    likeIcon.addEventListener("click", () => {
        liked = !liked;
        if (liked) {
            likeIcon.src = "assets/images/icons/like_fill.png";
            likeCount.textContent = parseInt(likeCount.textContent) + 1;
            if (disliked) {
                disliked = false;
                dislikeIcon.src = "assets/images/icons/dislike.png";
                dislikeCount.textContent = parseInt(dislikeCount.textContent) - 1;
            }
        } else {
            likeIcon.src = "assets/images/icons/like.webp";
            likeCount.textContent = parseInt(likeCount.textContent) - 1;
        }
        toggleVisibility();
    });

    dislikeIcon.addEventListener("click", () => {
        disliked = !disliked;
        if (disliked) {
            dislikeIcon.src = "assets/images/icons/dislike_fill.png";
            dislikeCount.textContent = parseInt(dislikeCount.textContent) + 1;
            if (liked) {
                liked = false;
                likeIcon.src = "assets/images/icons/like.webp";
                likeCount.textContent = parseInt(likeCount.textContent) - 1;
            }
        } else {
            dislikeIcon.src = "assets/images/icons/dislike.png";
            dislikeCount.textContent = parseInt(dislikeCount.textContent) - 1;
        }
        toggleVisibility();
    });
});

// ======== Service Inner Page Comments Like Or Dislike Code End ======== //

// ======== Product Inner Page Steps Code Start ======== //

// Step Navigation Logic
const indicators = document.querySelectorAll(".steps .step");
const contents = document.querySelectorAll("#stepsContainer .step");
const continueButtons = document.querySelectorAll(".next_step");
const backBtn = document.querySelectorAll(".prev_btn")
let currentStep = 0;

// Initial setup
function showStep(index) {
    contents.forEach((el, i) => {
        el.style.display = i === index ? "block" : "none";
        indicators[i].classList.toggle("active", i === index);
    });
    currentStep = index;
}
showStep(0);

// Continue button logic
continueButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        if (currentStep < contents.length - 1) {
            showStep(currentStep + 1);
        }
    });
});

// Back button logic
backBtn.forEach(btn => {
    btn.addEventListener("click", () => {
        if (currentStep > 0) {
            showStep(currentStep - 1);
        }
    });
});

// Product Quantity Logic
const decreaseBtn = document.getElementById("decreaseQty");
const increaseBtn = document.getElementById("increaseQty");
const quantityDisplay = document.getElementById("itemQty");

let checkOutQuantity = 1;

function updateQuantityDisplay() {
    quantityDisplay.textContent = checkOutQuantity.toString().padStart(2, '0'); // FIXED
}

increaseBtn.addEventListener("click", () => {
    checkOutQuantity++;
    updateQuantityDisplay();
});

decreaseBtn.addEventListener("click", () => {
    if (checkOutQuantity > 1) {
        checkOutQuantity--;
        updateQuantityDisplay();
    }
});

// Initial quantity display
updateQuantityDisplay();


function toggleDropdown(element) {
    const dropdownContent = element.nextElementSibling;
    dropdownContent.style.display = dropdownContent.style.display === "block" ? "none" : "block";
}

// ======== Product Inner Page Steps Code End ======== //

// ======== Product Inner Page Form Code Start ======== //

document.getElementById('date').addEventListener('input', function (e) {
    this.type = 'text';
    var input = this.value;
    if (/\D\/$/.test(input)) input = input.substr(0, input.length - 3);
    var values = input.split('/').map(function (v) { return v.replace(/\D/g, '') });
    if (values[0]) values[0] = checkValue(values[0], 12, 2);
    if (values[1]) {
        var temp = values[1];
        values[1] = checkValue(values[1], 99, 2);
        console.log(temp + '--' + values[1]);
    }

    var output = values.map(function (v, i) {
        return v.length == 2 && i < 2 ? v + ' / ' : v;
    });
    this.value = output.join('').substr(0, 7);
});

function checkValue(str, max, len) {
    var num = parseInt(str);
    if (isNaN(num) || num <= 0) {
        num = 1;
    } else if (num > max) {
        num = parseInt(num.toString().substr(0, len));
        if (num > max && len > 0) {
            num = checkValue(str, max, (len - 1));
        }
    }
    str = num > parseInt(max.toString().charAt(0)) && num.toString().length == 1 ? '0' + num : num.toString();
    // };
    return str;
};

// ======== Product Inner Page Form Code End ======== //