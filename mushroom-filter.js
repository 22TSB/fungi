const cards = document.querySelectorAll(".mushroom-guide .card");
const seasonalFilter = document.querySelector("#season");
const edibleFilter = document.querySelector("#edible");
const noResultMessage = document.querySelector(".no-matches");

const currentFilters = {
    season: "all",
    edible: "all"
};

cards.forEach((card, index) => {
    const mushroomId = `mushroom-${index + 1}`;
    card.style.viewTransitionName = `card-${mushroomId}`;
});

const filterCards = () => {
    let hasVisibleCards = false;
    cards.forEach((card) => {
        const season = card.querySelector('[data-season]').dataset.season;
        const edible = card.querySelector('[data-edible]').dataset.edible;

        const matchesSeason = currentFilters.season === season;
        const matchesEdible = currentFilters.edible === edible;

        if ((matchesSeason || currentFilters.season === "all") && (matchesEdible || currentFilters.edible === "all")) {
            card.hidden = false;
            hasVisibleCards = true;
        }
        else {
            card.hidden = true;
        }
    });
    noResultMessage.hidden = hasVisibleCards;
};

const updateFilter = (e) => {
    const filterType = e.target.name;
    currentFilters[filterType] = e.target.value;

    if (!document.startViewTransition) {
        filterCards();
        return;
    }

    document.startViewTransition(() => filterCards());
};

const enableFiltering = () => {
    seasonalFilter.hidden = false;
    edibleFilter.hidden = false;
};

seasonalFilter.addEventListener("change", updateFilter);
edibleFilter.addEventListener("change", updateFilter);
enableFiltering();
