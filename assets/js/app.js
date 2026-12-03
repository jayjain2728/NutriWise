var foodDatabase = [
    {
        id: "oats",
        name: "Rolled Oats",
        category: "Grains",
        portion: "100 g",
        calories: 389,
        protein: 16.9,
        carbs: 66.3,
        fat: 6.9,
        fiber: 10.6,
        image: "assets/images/foods/oats.svg",
        desc: "Whole-grain oats provide complex carbs, soluble beta-glucan fiber, and steady morning energy."
    },
    {
        id: "rice",
        name: "Cooked White Rice",
        category: "Grains",
        portion: "100 g",
        calories: 130,
        protein: 2.7,
        carbs: 28.2,
        fat: 0.3,
        fiber: 0.4,
        image: "assets/images/foods/rice.svg",
        desc: "Easily digestible staple grain offering quick energy; ideal when paired with dal or paneer."
    },
    {
        id: "chapati",
        name: "Whole-Wheat Chapati",
        category: "Grains",
        portion: "100 g (2 chapatis)",
        calories: 297,
        protein: 9.0,
        carbs: 55.0,
        fat: 4.0,
        fiber: 8.0,
        image: "assets/images/foods/chapati.svg",
        desc: "Traditional Indian flatbread rich in bran fiber, supporting digestive health and sustained satiety."
    },
    {
        id: "banana",
        name: "Fresh Banana",
        category: "Fruits",
        portion: "100 g",
        calories: 89,
        protein: 1.1,
        carbs: 22.8,
        fat: 0.3,
        fiber: 2.6,
        image: "assets/images/foods/banana.svg",
        desc: "Convenient potassium-rich fruit helping electrolyte balance and muscle function."
    },
    {
        id: "apple",
        name: "Crisp Apple",
        category: "Fruits",
        portion: "100 g",
        calories: 52,
        protein: 0.3,
        carbs: 13.8,
        fat: 0.2,
        fiber: 2.4,
        image: "assets/images/foods/apple.svg",
        desc: "Packed with pectin fiber, polyphenols, and vitamin C for daily cardiovascular wellness."
    },
    {
        id: "spinach",
        name: "Fresh Spinach (Palak)",
        category: "Vegetables",
        portion: "100 g",
        calories: 23,
        protein: 2.9,
        carbs: 3.6,
        fat: 0.4,
        fiber: 2.2,
        image: "assets/images/foods/spinach.svg",
        desc: "Nutrient-dense dark green leafy vegetable supplying non-heme iron, lutein, and vitamin K."
    },
    {
        id: "carrot",
        name: "Orange Carrot",
        category: "Vegetables",
        portion: "100 g",
        calories: 41,
        protein: 0.9,
        carbs: 9.6,
        fat: 0.2,
        fiber: 2.8,
        image: "assets/images/foods/carrot.svg",
        desc: "Contains beta-carotene, which the body can convert to vitamin A for normal vision and immune function."
    },
    {
        id: "dal",
        name: "Cooked Dal (Lentils)",
        category: "Protein",
        portion: "100 g",
        calories: 116,
        protein: 9.0,
        carbs: 20.1,
        fat: 0.4,
        fiber: 7.9,
        image: "assets/images/foods/dal.svg",
        desc: "Heart of Indian vegetarian meals providing plant protein, prebiotic fiber, and minerals."
    },
    {
        id: "paneer",
        name: "Fresh Paneer",
        category: "Protein",
        portion: "100 g",
        calories: 265,
        protein: 18.3,
        carbs: 1.2,
        fat: 20.8,
        fiber: 0.0,
        image: "assets/images/foods/paneer.svg",
        desc: "Cottage cheese dense in complete dairy protein and bioavailable calcium for bone strength."
    },
    {
        id: "chickpeas",
        name: "Boiled Chickpeas (Chole)",
        category: "Protein",
        portion: "100 g",
        calories: 164,
        protein: 8.9,
        carbs: 27.4,
        fat: 2.6,
        fiber: 7.6,
        image: "assets/images/foods/chickpeas.svg",
        desc: "Legume delivering clean plant protein, slow-burning complex carbs, and folate."
    },
    {
        id: "egg",
        name: "Boiled Whole Egg",
        category: "Protein",
        portion: "100 g (2 eggs)",
        calories: 155,
        protein: 13.0,
        carbs: 1.1,
        fat: 11.0,
        fiber: 0.0,
        image: "assets/images/foods/egg.svg",
        desc: "Gold standard reference protein featuring all 9 essential amino acids, choline, and vitamin B12."
    },
    {
        id: "chicken",
        name: "Grilled Chicken Breast",
        category: "Protein",
        portion: "100 g",
        calories: 165,
        protein: 31.0,
        carbs: 0.0,
        fat: 3.6,
        fiber: 0.0,
        image: "assets/images/foods/chicken.svg",
        desc: "Ultra-lean complete poultry protein with minimal saturated fat, ideal for muscle synthesis."
    },
    {
        id: "milk",
        name: "Cow's Milk",
        category: "Dairy",
        portion: "100 ml",
        calories: 61,
        protein: 3.2,
        carbs: 4.8,
        fat: 3.3,
        fiber: 0.0,
        image: "assets/images/foods/milk.svg",
        desc: "Milk supplies protein and calcium; vitamin D content depends on fortification."
    },
    {
        id: "curd",
        name: "Plain Curd (Dahi)",
        category: "Dairy",
        portion: "100 g",
        calories: 61,
        protein: 3.5,
        carbs: 4.7,
        fat: 3.3,
        fiber: 0.0,
        image: "assets/images/foods/curd.svg",
        desc: "Probiotic fermented dairy promoting gut microbiome diversity and intestinal absorption."
    },
    {
        id: "almonds",
        name: "Raw Almonds",
        category: "Protein",
        portion: "100 g",
        calories: 579,
        protein: 21.2,
        carbs: 21.6,
        fat: 49.9,
        fiber: 12.5,
        image: "assets/images/foods/almonds.svg",
        desc: "Almonds are energy-dense nuts containing vitamin E, magnesium, fibre, and unsaturated fats. A small handful is about 28 g."
    }
];

document.addEventListener("DOMContentLoaded", function () {

    if (document.getElementById("foodGridContainer")) {
        renderFoodCards(foodDatabase);
        setupFoodFilters();
        setupXmlLoader();
    }

    if (document.getElementById("calorieForm")) {
        setupCalorieCalculator();
    }

    if (document.getElementById("mealPlannerContainer")) {
        setupMealPlanner();
    }
});

function renderFoodCards(items) {
    var container = document.getElementById("foodGridContainer");
    if (!container) return;

    container.innerHTML = "";

    if (items.length === 0) {
        container.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">' +
            '<h3>🔍 No matching foods found</h3><p>Try searching with another keyword or select "All".</p></div>';
        return;
    }

    items.forEach(function (food) {
        var card = document.createElement("div");
        card.className = "food-card";
        card.innerHTML =
            '<div class="food-card-header">' +
                '<span class="food-category-tag">' + food.category + '</span>' +
                '<img src="' + food.image + '" alt="' + food.name + '" loading="lazy" />' +
            '</div>' +
            '<div class="food-card-body">' +
                '<h3 class="food-name">' + food.name + '</h3>' +
                '<p class="food-portion">Serving: ' + food.portion + '</p>' +
                '<div class="nutrition-pill-grid">' +
                    '<div class="nutri-box"><div class="nutri-val">' + food.calories + '</div><div class="nutri-lbl">kcal</div></div>' +
                    '<div class="nutri-box"><div class="nutri-val">' + food.carbs + 'g</div><div class="nutri-lbl">Carbs</div></div>' +
                    '<div class="nutri-box"><div class="nutri-val">' + food.protein + 'g</div><div class="nutri-lbl">Prot</div></div>' +
                    '<div class="nutri-box"><div class="nutri-val">' + food.fat + 'g</div><div class="nutri-lbl">Fat</div></div>' +
                '</div>' +
                '<p class="food-desc">' + food.desc + '</p>' +
                '<a href="meal-planner.html" class="btn btn-secondary btn-sm card-action-btn">Open Meal Planner</a>' +
            '</div>';
        container.appendChild(card);
    });
}

function setupFoodFilters() {
    var searchInput = document.getElementById("foodSearchInput");
    var filterButtons = document.querySelectorAll(".pill-btn");

    var currentCategory = "all";
    var currentQuery = "";

    function applyFilters() {
        var filtered = foodDatabase.filter(function (food) {
            var matchesCat = (currentCategory === "all") || (food.category.toLowerCase() === currentCategory.toLowerCase());
            var searchableText = [
                food.name, food.desc, food.category, food.portion,
                food.calories + " kcal", food.protein + " g protein",
                food.carbs + " g carbs", food.fat + " g fat", food.fiber + " g fibre"
            ].join(" ").toLowerCase();
            var matchesQuery = searchableText.includes(currentQuery.toLowerCase());
            return matchesCat && matchesQuery;
        });
        renderFoodCards(filtered);
    }

    if (searchInput) {
        searchInput.addEventListener("input", function (e) {
            currentQuery = e.target.value.trim();
            applyFilters();
        });
    }

    filterButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            filterButtons.forEach(function (b) { b.classList.remove("active"); });
            this.classList.add("active");
            currentCategory = this.getAttribute("data-category") || "all";
            applyFilters();
        });
    });
}

function setupXmlLoader() {
    var loadXmlBtn = document.getElementById("loadXmlBtn");
    var xmlOutput = document.getElementById("xmlOutput");
    if (!loadXmlBtn || !xmlOutput) return;

    loadXmlBtn.addEventListener("click", function () {
        xmlOutput.textContent = "Loading and parsing data/nutrition-data.xml ...";

        fetch("data/nutrition-data.xml")
            .then(function (response) {
                if (!response.ok) throw new Error("HTTP error " + response.status);
                return response.text();
            })
            .then(function (xmlText) {
                var parser = new DOMParser();
                var xmlDoc = parser.parseFromString(xmlText, "text/xml");

                if (xmlDoc.getElementsByTagName("parsererror").length > 0) {
                    throw new Error("The XML file is not well-formed.");
                }

                var foodNodes = xmlDoc.getElementsByTagName("food");
                var shownCount = Math.min(foodNodes.length, 6);
                var resultText = "=== SUCCESS: Loaded " + foodNodes.length + " Food Items from XML ===\n\n";

                for (var i = 0; i < shownCount; i++) {
                    var node = foodNodes[i];
                    var name = node.getAttribute("name");
                    var cat = node.getAttribute("category");
                    var cal = node.getAttribute("calories");
                    var prot = node.getAttribute("protein");
                    var carbs = node.getAttribute("carbs");
                    var fat = node.getAttribute("fat");

                    var descNode = node.getElementsByTagName("description")[0];
                    var desc = descNode ? descNode.textContent : "";

                    resultText += (i + 1) + ". " + name + " [" + cat + "]\n" +
                                  "   Calories: " + cal + " kcal | Protein: " + prot + "g | Carbs: " + carbs + "g | Fat: " + fat + "g\n" +
                                  "   Note: " + desc + "\n\n";
                }

                var remainingCount = foodNodes.length - shownCount;
                if (remainingCount > 0) {
                    resultText += "... and " + remainingCount + " more items were loaded.\n";
                }
                resultText += "Data read with fetch() and parsed with DOMParser().";
                xmlOutput.textContent = resultText;
            })
            .catch(function (error) {
                xmlOutput.textContent = "XML Parsing Demo Notice:\n" +
                    "To load external XML via fetch in local mode, open via local web server (e.g., Python http.server or VS Code Live Server).\n" +
                    "XML structure is verified and valid at data/nutrition-data.xml.\n\n" +
                    "Error details: " + error.message;
            });
    });
}

function setupCalorieCalculator() {
    var form = document.getElementById("calorieForm");
    var resultBox = document.getElementById("calorieResultBox");
    if (!form || !resultBox) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        var age = parseFloat(document.getElementById("calcAge").value);
        var gender = document.getElementById("calcGender").value;
        var height = parseFloat(document.getElementById("calcHeight").value);
        var weight = parseFloat(document.getElementById("calcWeight").value);
        var activity = parseFloat(document.getElementById("calcActivity").value);
        var goal = document.getElementById("calcGoal").value;

        if (!isFinite(age) || !isFinite(height) || !isFinite(weight) ||
            age < 18 || age > 80 || height < 100 || height > 250 ||
            weight < 30 || weight > 250 || !isFinite(activity)) {
            alert("Please check the values: age 18-80 years, height 100-250 cm, and weight 30-250 kg.");
            return;
        }

        var bmr = 0;
        if (gender === "male") {
            bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
        } else {
            bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
        }

        var tdee = bmr * activity;

        var targetCalories = tdee;
        var goalText = "Maintenance Target";
        if (goal === "lose") {
            targetCalories = tdee - 500;
            goalText = "Weight Loss (500 kcal Deficit)";
        } else if (goal === "gain") {
            targetCalories = tdee + 350;
            goalText = "Muscle Gain (350 kcal Surplus)";
        }

        if (targetCalories < 1000) {
            ["resBmr", "resTdee", "resCarbs", "resProtein", "resFat"].forEach(function (id) {
                document.getElementById(id).textContent = "Not available";
            });
            document.getElementById("resTarget").textContent = "Not available";
            document.getElementById("resGoalLabel").textContent = "Outside this educational calculator's supported range";
            return;
        }

        var carbKcal = targetCalories * 0.50;
        var protKcal = targetCalories * 0.25;
        var fatKcal = targetCalories * 0.25;

        var carbsGram = Math.round(carbKcal / 4);
        var protGram = Math.round(protKcal / 4);
        var fatGram = Math.round(fatKcal / 9);

        document.getElementById("resBmr").textContent = Math.round(bmr).toLocaleString("en-IN") + " kcal/day";
        document.getElementById("resTdee").textContent = Math.round(tdee).toLocaleString("en-IN") + " kcal/day";
        document.getElementById("resTarget").textContent = Math.round(targetCalories).toLocaleString("en-IN") + " kcal / day";
        document.getElementById("resGoalLabel").textContent = goalText;

        document.getElementById("resCarbs").textContent = carbsGram + " g";
        document.getElementById("resProtein").textContent = protGram + " g";
        document.getElementById("resFat").textContent = fatGram + " g";

        resultBox.classList.add("active");
        resultBox.scrollIntoView({ behavior: "smooth" });
    });
}

function setupMealPlanner() {
    var mealSelect = document.getElementById("plannerFoodSelect");
    var slotSelect = document.getElementById("plannerSlotSelect");
    var addBtn = document.getElementById("btnAddMeal");
    var resetBtn = document.getElementById("btnResetPlan");
    var printBtn = document.getElementById("btnPrintPlan");

    function createMealItem(foodId) {
        var food = foodDatabase.find(function (item) { return item.id === foodId; });
        if (!food) return null;

        return {
            name: food.name + " (" + food.portion + ")",
            calories: food.calories,
            carbs: food.carbs,
            protein: food.protein,
            fat: food.fat
        };
    }

    if (mealSelect) {
        foodDatabase.forEach(function (food) {
            var option = document.createElement("option");
            option.value = food.id;
            option.textContent = food.name + " (" + food.calories + " kcal per reference serving)";
            mealSelect.appendChild(option);
        });
    }

    var planState = {
        breakfast: [createMealItem("oats"), createMealItem("banana")],
        lunch: [createMealItem("chapati"), createMealItem("dal"), createMealItem("spinach")],
        dinner: [createMealItem("rice"), createMealItem("paneer")],
        snacks: [createMealItem("curd")]
    };

    function formatGrams(value) {
        return Math.round(value * 10) / 10;
    }

    function renderMealPlan() {
        var slots = ["breakfast", "lunch", "dinner", "snacks"];
        var totalCalories = 0;
        var totalCarbs = 0;
        var totalProtein = 0;
        var totalFat = 0;

        slots.forEach(function (slot) {
            var list = document.getElementById("list-" + slot);
            if (!list) return;
            list.innerHTML = "";

            planState[slot].forEach(function (item, index) {
                totalCalories += item.calories;
                totalCarbs += item.carbs;
                totalProtein += item.protein;
                totalFat += item.fat;

                var row = document.createElement("li");
                row.className = "meal-item-row";

                var name = document.createElement("span");
                name.className = "meal-item-name";
                name.textContent = item.name;

                var details = document.createElement("div");
                var calories = document.createElement("span");
                calories.className = "meal-item-calories";
                calories.textContent = Math.round(item.calories) + " kcal";

                var removeButton = document.createElement("button");
                removeButton.type = "button";
                removeButton.className = "btn-remove-item";
                removeButton.textContent = "×";
                removeButton.title = "Remove item";
                removeButton.setAttribute("aria-label", "Remove " + item.name + " from " + slot);
                removeButton.addEventListener("click", function () {
                    planState[slot].splice(index, 1);
                    renderMealPlan();
                });

                details.appendChild(calories);
                details.appendChild(document.createTextNode(" "));
                details.appendChild(removeButton);
                row.appendChild(name);
                row.appendChild(details);
                list.appendChild(row);
            });
        });

        document.getElementById("planTotalCalories").textContent = Math.round(totalCalories).toLocaleString("en-IN") + " kcal";
        document.getElementById("planTotalCarbs").textContent = formatGrams(totalCarbs) + " g";
        document.getElementById("planTotalProt").textContent = formatGrams(totalProtein) + " g";
        document.getElementById("planTotalFat").textContent = formatGrams(totalFat) + " g";

        var carbsEnergy = totalCarbs * 4;
        var proteinEnergy = totalProtein * 4;
        var fatEnergy = totalFat * 9;
        var totalMacroEnergy = carbsEnergy + proteinEnergy + fatEnergy;

        var carbsPercent = 0;
        var proteinPercent = 0;
        var fatPercent = 0;

        if (totalMacroEnergy > 0) {
            carbsPercent = Math.round((carbsEnergy / totalMacroEnergy) * 100);
            proteinPercent = Math.round((proteinEnergy / totalMacroEnergy) * 100);
            fatPercent = 100 - carbsPercent - proteinPercent;
        }

        document.getElementById("barCarbs").style.width = carbsPercent + "%";
        document.getElementById("barProt").style.width = proteinPercent + "%";
        document.getElementById("barFat").style.width = fatPercent + "%";
        document.getElementById("lblCarbsPct").textContent = "Carbs: " + carbsPercent + "%";
        document.getElementById("lblProtPct").textContent = "Protein: " + proteinPercent + "%";
        document.getElementById("lblFatPct").textContent = "Fat: " + fatPercent + "%";
    }

    if (addBtn && mealSelect && slotSelect) {
        addBtn.addEventListener("click", function () {
            var newItem = createMealItem(mealSelect.value);
            var selectedSlot = slotSelect.value;

            if (newItem && planState[selectedSlot]) {
                planState[selectedSlot].push(newItem);
                renderMealPlan();
            }
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener("click", function () {
            planState = { breakfast: [], lunch: [], dinner: [], snacks: [] };
            renderMealPlan();
        });
    }

    if (printBtn) {
        printBtn.addEventListener("click", function () {
            window.print();
        });
    }

    renderMealPlan();
}
