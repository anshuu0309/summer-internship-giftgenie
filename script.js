(function () {

    const gifts = [

        {name:"Teddy Bear",relation:"Friend",occasion:"Birthday",interest:"Art and Craft",price:450,image:"teddy_bear.jpg"},
        {name:"Smart Watch",relation:"Brother",occasion:"Birthday",interest:"Technology",price:1800,image:"smart_watch.jpg"},
        {name:"Novel",relation:"Friend",occasion:"Friendship",interest:"Books",price:350,image:"novel.jpg"},
        {name:"Perfume",relation:"Mother",occasion:"Birthday",interest:"Beauty",price:900,image:"perfume.jpg"},
        {name:"Handbag",relation:"Sister",occasion:"Anniversary",interest:"Fashion",price:1400,image:"handbag.jpg"},
        {name:"Wallet",relation:"Father",occasion:"Birthday",interest:"Fashion",price:600,image:"wallet.jpg"},
        {name:"Headphones",relation:"Brother",occasion:"Birthday",interest:"Music",price:1200,image:"headphones.jpg"},
        {name:"Art Kit",relation:"Sister",occasion:"Friendship",interest:"Art and Craft",price:500,image:"art_kit.jpg"},
        {name:"Cricket Bat",relation:"Brother",occasion:"Birthday",interest:"Sports",price:1500,image:"cricket_bat.jpg"},
        {name:"Skincare Kit",relation:"Mother",occasion:"Anniversary",interest:"Beauty",price:850,image:"skincare_kit.jpg"},
        {name:"Music Speaker",relation:"Friend",occasion:"Birthday",interest:"Music",price:1600,image:"music_speaker.jpg"},
        {name:"Travel Bag",relation:"Father",occasion:"Birthday",interest:"Travel",price:1300,image:"travel_bag.jpg"},
        {name:"Photo Frame",relation:"Friend",occasion:"Friendship",interest:"Art and Craft",price:400,image:"photo_frame.jpg"},
        {name:"Coffee Mug",relation:"Mother",occasion:"Birthday",interest:"Art and Craft",price:250,image:"coffee_mug.jpg"},

        {name:"Sunglasses",relation:"Friend",occasion:"Birthday",interest:"Fashion",price:700,image:"sunglasses.jpg"},
        {name:"Watch",relation:"Brother",occasion:"Birthday",interest:"Fashion",price:1500,image:"watch.jpg"},
        {name:"Necklace",relation:"Mother",occasion:"Anniversary",interest:"Fashion",price:1800,image:"necklace.jpg"},
        {name:"Bracelet",relation:"Friend",occasion:"Friendship",interest:"Fashion",price:400,image:"bracelet.jpg"},
        {name:"Scarf",relation:"Sister",occasion:"Birthday",interest:"Fashion",price:500,image:"scarf.jpg"},
        {name:"Bluetooth Earbuds",relation:"Friend",occasion:"Birthday",interest:"Technology",price:1500,image:"bluetooth_earbuds.jpg"},
        {name:"Wireless Mouse",relation:"Father",occasion:"Birthday",interest:"Technology",price:600,image:"wireless_mouse.jpg"},
        {name:"Laptop Stand",relation:"Brother",occasion:"Just Because",interest:"Technology",price:800,image:"laptop_stand.jpg"},
        {name:"Table Lamp",relation:"Sister",occasion:"Birthday",interest:"Technology",price:700,image:"table_lamp.jpg"},
        {name:"Diary",relation:"Sister",occasion:"Birthday",interest:"Books",price:300,image:"diary.jpg"},
        {name:"Kindle",relation:"Mother",occasion:"Birthday",interest:"Books",price:5000,image:"kindle.jpg"},
        {name:"Story Book",relation:"Friend",occasion:"Birthday",interest:"Books",price:250,image:"story_book.jpg"},
        {name:"Book Set",relation:"Brother",occasion:"Birthday",interest:"Books",price:900,image:"book_set.jpg"},
        {name:"Notebook Set",relation:"Sister",occasion:"Just Because",interest:"Books",price:400,image:"notebook_set.jpg"},
        {name:"Makeup Kit",relation:"Sister",occasion:"Birthday",interest:"Beauty",price:1200,image:"makeup_kit.jpg"},
        {name:"Perfume Set",relation:"Mother",occasion:"Birthday",interest:"Beauty",price:1500,image:"perfume_set.jpg"},
        {name:"Beauty Box",relation:"Friend",occasion:"Birthday",interest:"Beauty",price:700,image:"beauty_box.jpg"},
        {name:"Nail Art Kit",relation:"Sister",occasion:"Friendship",interest:"Beauty",price:450,image:"nail_art_kit.jpg"},
        {name:"Hair Care Kit",relation:"Mother",occasion:"Birthday",interest:"Beauty",price:900,image:"hair_care_kit.jpg"},
        {name:"Football",relation:"Friend",occasion:"Birthday",interest:"Sports",price:600,image:"football.jpg"},
        {name:"Yoga Mat",relation:"Mother",occasion:"Just Because",interest:"Sports",price:700,image:"yoga_mat.jpg"},
        {name:"Gym Bag",relation:"Brother",occasion:"Birthday",interest:"Sports",price:900,image:"gym_bag.jpg"},
        {name:"Badminton Set",relation:"Friend",occasion:"Friendship",interest:"Sports",price:1200,image:"badminton_set.jpg"},
        {name:"Skipping Rope",relation:"Sister",occasion:"Birthday",interest:"Sports",price:250,image:"skipping_rope.jpg"},
        {name:"Guitar",relation:"Brother",occasion:"Birthday",interest:"Music",price:4500,image:"guitar.jpg"},
        {name:"Musical Keyboard",relation:"Sister",occasion:"Birthday",interest:"Music",price:3500,image:"keyboard.jpg"},
        {name:"Music Headphones",relation:"Friend",occasion:"Birthday",interest:"Music",price:1100,image:"music_headphones.jpg"},
        {name:"Vinyl Record",relation:"Father",occasion:"Birthday",interest:"Music",price:800,image:"vinyl_record.jpg"},
        {name:"Travel Pillow",relation:"Mother",occasion:"Anniversary",interest:"Travel",price:500,image:"travel_pillow.jpg"},
        {name:"Water Bottle",relation:"Friend",occasion:"Friendship",interest:"Travel",price:350,image:"water_bottle.jpg"},
        {name:"Travel Organizer",relation:"Sister",occasion:"Birthday",interest:"Travel",price:600,image:"travel_organizer.jpg"},
        {name:"Backpack",relation:"Brother",occasion:"Birthday",interest:"Travel",price:1500,image:"backpack.jpg"},
        {name:"Sketchbook",relation:"Friend",occasion:"Birthday",interest:"Art and Craft",price:300,image:"sketchbook.jpg"},
        {name:"Plant Pot",relation:"Mother",occasion:"Just Because",interest:"Art and Craft",price:350,image:"plant_pot.jpg"},
        {name:"Painting Kit",relation:"Sister",occasion:"Birthday",interest:"Art and Craft",price:800,image:"painting_kit.jpg"},
        {name:"Gift Box",relation:"Friend",occasion:"Friendship",interest:"Art and Craft",price:500,image:"gift_box.jpg"}

    ];

    function recommendGifts(relation, occasion, interest, budget) {

        let results = gifts.filter(function (gift) {
            return gift.price <= budget;
        });

        results.forEach(function (gift) {

            gift.score = 0;

            if (gift.relation === relation) gift.score += 3;
            if (gift.occasion === occasion) gift.score += 3;
            if (gift.interest === interest) gift.score += 4;

        });

        results.sort(function (a, b) {
            return b.score - a.score;
        });

        return results.slice(0, 5);
    }


    const giftForm = document.getElementById("giftForm");

    if (giftForm) {

        giftForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const relation = document.getElementById("relation").value;
            const occasion = document.getElementById("occasion").value;
            const interest = document.getElementById("interest").value;
            const budget = Number(document.getElementById("budget").value);

            const results = recommendGifts(
                relation, occasion, interest, budget
            );

            localStorage.setItem("giftResults", JSON.stringify(results));

            window.location.href = "result.html";

        });

    }


    const giftResults = document.getElementById("giftResults");

    if (giftResults) {

        const results = JSON.parse(
            localStorage.getItem("giftResults") || "[]"
        );

        if (results.length === 0) {

            giftResults.innerHTML =
                "<h2>No gifts found! Please try again.</h2>";

        } else {

            results.forEach(function (gift) {

                const card = document.createElement("div");
                card.className = "gift-card";

                const image = document.createElement("img");

                image.src = "static/images/" + gift.image;
                image.alt = gift.name;
                image.className = "gift-image";

                image.onerror = function () {
                    this.style.display = "none";
                };

                const title = document.createElement("h2");
                title.textContent = gift.name;

                const price = document.createElement("p");
                price.textContent = "Price: ₹" + gift.price;

                const score = document.createElement("p");
                score.textContent = "Match Score: " + gift.score + "/10";

                const button = document.createElement("a");

                button.href =
                    "https://www.amazon.in/s?k=" +
                    encodeURIComponent(gift.name);

                button.target = "_blank";
                button.rel = "noopener noreferrer";
                button.className = "amazon-button";
                button.textContent = "Buy on Amazon 🛒";

                card.appendChild(image);
                card.appendChild(title);
                card.appendChild(price);
                card.appendChild(score);
                card.appendChild(button);

                giftResults.appendChild(card);

            });

        }

    }

})();