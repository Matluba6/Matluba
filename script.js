const flowers = [
    {
        id: 1,
        name: "Royal Crimson Roses",
        description: "Eksklyuziv qizil atirgullar, premium o‘ram va nafis dizayn bilan",
        category: "Luxury Roses",
        price: 450000,
        rating: 5.0,
        colours: ["crimson", "deep red"],
        image: "./img/royal-roses.webp"
    },
    {
        id: 2,
        name: "Ivory Elegance Bouquet",
        description: "Oq atirgul va liliyadan iborat hashamatli kompozitsiya",
        category: "Wedding Luxury",
        price: 520000,
        rating: 4.9,
        colours: ["ivory", "white"],
        image: "./img/ivory-boutique.png"
    },
    {
        id: 3,
        name: "Golden Sunset Tulips",
        description: "Oltin rangli lolalar bilan yaratilgan premium guldasta",
        category: "Seasonal Premium",
        price: 380000,
        rating: 4.8,
        colours: ["golden", "yellow"],
        image: "./img/sunset-tulips.avif"
    },
    {
        id: 4,
        name: "Midnight Orchid",
        description: "Qoramtir binafsha orkide — noyob va qimmat tur",
        category: "Exotic Collection",
        price: 750000,
        rating: 5.0,
        colours: ["deep purple", "black"],
        image: "./img/Orchide.jpg"
    },
    {
        id: 5,
        name: "Blush Peony Deluxe",
        description: "Pushti pionlardan iborat romantik premium buket",
        category: "Romantic Luxury",
        price: 490000,
        rating: 4.9,
        colours: ["blush pink", "soft pink"],
        image: "./img/blush-peony.jpg"
    },
    {
        id: 6,
        name: "Emerald Garden Mix",
        description: "Yashil va oq gullardan iborat tabiiy premium aralashma",
        category: "Nature Luxury",
        price: 410000,
        rating: 4.8,
        colours: ["green", "white"],
        image: "./img/emeral-garden.jpg"
    },
    {
        id: 7,
        name: "Velvet Night Roses",
        description: "Qoramtir qizil velvet atirgullar — chuqur romantika ramzi",
        category: "Luxury Roses",
        price: 600000,
        rating: 5.0,
        colours: ["burgundy", "dark red"],
        image: "./img/velvet1.jfif"
    },
    {
        id: 8,
        name: "Champagne Bloom Set",
        description: "Shampan rangli gullardan tashkil topgan nafis to‘plam",
        category: "Exclusive Set",
        price: 530000,
        rating: 4.9,
        colours: ["champagne", "beige"],
        image: "./img/champagne-set.jpg"
    },
    {
        id: 9,
        name: "Diamond White Collection",
        description: "To‘liq oq premium kolleksiya — sof hashamat",
        category: "Signature Collection",
        price: 800000,
        rating: 5.0,
        colours: ["pure white"],
        image: "./img/diamond.png"
    },
    {
        id: 10,
        name: "Scarlet Passion Box",
        description: "Qizil gullar qutida — zamonaviy premium dizayn",
        category: "Box Collection",
        price: 470000,
        rating: 4.8,
        colours: ["scarlet", "red"],
        image: "./img/Scarlet-box.webp"
    },
    {
        id: 11,
        name: "Royal Garden Basket",
        description: "Savatchadagi hashamatli gul kompozitsiyasi",
        category: "Basket Luxury",
        price: 550000,
        rating: 4.9,
        colours: ["mixed"],
        image: "./img/royal-basket.avif"
    },
    {
        id: 12,
        name: "Pink Velvet Dream",
        description: "Pushti velvet gullar bilan yaratilgan romantik dizayn",
        category: "Romantic Luxury",
        price: 460000,
        rating: 4.8,
        colours: ["pink", "rose"],
        image: "./img/velvet2.webp"
    },
    {
        id: 13,
        name: "Aurora Bloom Mix",
        description: "Tong ranglarini eslatuvchi premium aralash guldasta",
        category: "Seasonal Premium",
        price: 420000,
        rating: 4.7,
        colours: ["orange", "pink", "yellow"],
        image: "./img/Aurora-bloom.webp"
    },
    {
        id: 14,
        name: "Imperial Orchid Set",
        description: "Qirollik darajasidagi orkide kolleksiyasi",
        category: "Exotic Collection",
        price: 900000,
        rating: 5.0,
        colours: ["purple", "white"],
        image: "./img/Orchide.jpg"
    },
    {
        id: 15,
        name: "Luxury Sunflower Gold",
        description: "Premium kungaboqar oltin dizayn bilan",
        category: "Nature Luxury",
        price: 350000,
        rating: 4.7,
        colours: ["golden yellow"],
        image: "./img/sunflower.jpg"
    },
    {
        id: 16,
        name: "White Pearl Bouquet",
        description: "Marvariddek oppoq gullardan iborat buket",
        category: "Wedding Luxury",
        price: 580000,
        rating: 4.9,
        colours: ["pearl white"],
        image: "./img/white-pearl.png"
    },
    {
        id: 17,
        name: "Royal Blue Iris",
        description: "Ko‘k iris gullari bilan premium kompozitsiya",
        category: "Elegant Collection",
        price: 390000,
        rating: 4.8,
        colours: ["royal blue"],
        image: "./img/iris.jpg"
    },
    {
        id: 18,
        name: "Black Edition Roses",
        description: "Qora rangga yaqin noyob atirgullar",
        category: "Exclusive Set",
        price: 1000000,
        rating: 5.0,
        colours: ["black", "dark burgundy"],
        image: "./img/black.jpg"
    },
    {
        id: 19,
        name: "Flora Royale Signature",
        description: "Brendning eng mashhur va eksklyuziv guldastasi",
        category: "Signature Collection",
        price: 1200000,
        rating: 5.0,
        colours: ["mixed premium"],
        image: "./img/Flora-royal.jpg"
    },
    {
        id: 20,
        name: "Luxury Tulip Symphony",
        description: "Premium lolalar simfoniyasi — nafis va boy ko‘rinish",
        category: "Seasonal Premium",
        price: 400000,
        rating: 4.8,
        colours: ["red", "yellow", "pink"],
        image: "./img/luxuryT.jpg"
    }
]


const flowerList = document.getElementById("flower-list");

const navCart = document.getElementById("navCart");
const navFav = document.getElementById("navFav");

const sidebar = document.getElementById("sidebar");
const sidebarContent = document.getElementById("sidebarContent");
const sidebarTitle = document.getElementById("sidebarTitle");


let cart = JSON.parse(localStorage.getItem("cart")) || [];
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

function saveData() {
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("favorites", JSON.stringify(favorites));
}

function updateCounts() {
    navCart.setAttribute("data-count", cart.length);
    navFav.setAttribute("data-count", favorites.length);
}
function renderFlowers() {
    flowerList.innerHTML = "";

    flowers.forEach(flower => {

        const isFav = favorites.some(f => f.id === flower.id);
        const isInCart = cart.some(c => c.id === flower.id);

        const card = document.createElement("div");
        card.classList.add("flower-card");

        card.innerHTML = 
           
        ` <img src="${flower.image}" alt="">
            <div class="flower-content">
                <h3>${flower.name}</h3>
                <p>${flower.description}</p>
                <div class="price">${flower.price.toLocaleString()} so'm</div>

                <div class="card-btns">
                    <button class="cart-btn ${isInCart ? "active" : ""}">
                        🛒
                    </button>

                    <button class="fav-btn ${isFav ? "active" : ""}">
                        ❤️
                    </button>
                </div>
            </div>`

        card.querySelector(".cart-btn").addEventListener("click", () => {
            if (isInCart) {
                cart = cart.filter(c => c.id !== flower.id);
            } else {
                cart.push(flower);
            }
            saveData();
            renderFlowers();
            updateCounts();
        });

        card.querySelector(".fav-btn").addEventListener("click", () => {
            if (isFav) {
                favorites = favorites.filter(f => f.id !== flower.id);
            } else {
                favorites.push(flower);
            }
            saveData();
            renderFlowers();
            updateCounts();
        });

        flowerList.appendChild(card);
    });
}

function renderSidebar(items, type) {
    sidebarContent.innerHTML = "";

    if (items.length === 0) {
        sidebarContent.innerHTML = "<p>Hech narsa yo‘q </p>";
        return;
    }

    items.forEach(item => {
        const div = document.createElement("div");
        div.classList.add("sidebar-item");

        div.innerHTML = `
         <h4>${item.name}</h4>
            <p>${item.price.toLocaleString()} so'm</p>
        ;
`
        sidebarContent.appendChild(div);
    });
}

navFav.addEventListener("click", (e) => {
    e.stopPropagation();
    sidebar.classList.add("active");
    sidebarTitle.innerText = "Favorites ";
    renderSidebar(favorites, "fav");
});

navCart.addEventListener("click", (e) => {
    e.stopPropagation();
    sidebar.classList.add("active");
    sidebarTitle.innerText = "Cart ";
    renderSidebar(cart, "cart");
});

document.addEventListener("click", (e) => {
    if (
        !sidebar.contains(e.target) &&
        !navCart.contains(e.target) &&
        !navFav.contains(e.target)
    ) {
        sidebar.classList.remove("active");
    }
});

renderFlowers();
updateCounts();