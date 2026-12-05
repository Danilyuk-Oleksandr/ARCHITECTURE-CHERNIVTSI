document.addEventListener("DOMContentLoaded", () => {
    const tabs = document.querySelectorAll(".period-tab");
    const panel = document.getElementById("periodDetail");

    if (!tabs.length || !panel) return;

    const periods = {
        medieval: {
            date: "1408",
            title: "Перша письмова згадка",
            text: "Чернівці згадано в грамоті молдавського господаря Олександра Доброго, пов’язаній із торговельними правами львівських купців. Це найдавніша відома письмова згадка про місто."
        },
        habsburg: {
            date: "1775—1918",
            title: "Місто в Габсбурзькій монархії",
            text: "У цей період Чернівці стали адміністративним центром Буковини та активно розвивалися. З’явилися ратуша, університетський ансамбль, театральна будівля й численні громадські споруди."
        },
        modern: {
            date: "1918—1991",
            title: "Бурхливе XX століття",
            text: "Після розпаду Австро-Угорщини Буковина увійшла до складу Румунії. У 1940 році Північну Буковину включили до Української РСР. Місто пережило зміну державних режимів і суспільних систем."
        },
        today: {
            date: "1991—сьогодні",
            title: "Чернівці в незалежній Україні",
            text: "Сучасні Чернівці — культурний, освітній та адміністративний центр Буковини. Резиденція митрополитів отримала міжнародне визнання UNESCO у 2011 році."
        }
    };

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(item => {
                const isActive = item === tab;
                item.classList.toggle("is-active", isActive);
                item.setAttribute("aria-selected", String(isActive));
            });

            const period = periods[tab.dataset.period];

            panel.innerHTML = `
                <span class="period-date">${period.date}</span>
                <div>
                    <h3>${period.title}</h3>
                    <p>${period.text}</p>
                </div>
            `;
        });
    });
});
