const components = [
    {
        category: "cpu",
        name: "AMD Ryzen 5 5600",
        description: "6 ядер, 12 потоків, AM4",
        socket: "AM4",
        price: 4500
    },
    {
        category: "cpu",
        name: "AMD Ryzen 5 7600",
        description: "6 ядер, 12 потоків, AM5",
        socket: "AM5",
        price: 8500
    },
    {
        category: "motherboard",
        name: "Gigabyte B550M DS3H",
        description: "AM4, DDR4",
        socket: "AM4",
        memory: "DDR4",
        price: 4000
    },
    {
        category: "motherboard",
        name: "Gigabyte B650M DS3H",
        description: "AM5, DDR5",
        socket: "AM5",
        memory: "DDR5",
        price: 6500
    },
    {
        category: "gpu",
        name: "NVIDIA GeForce RTX 4060",
        description: "8 ГБ GDDR6",
        minPower: 550,
        price: 14500
    },
    {
        category: "gpu",
        name: "NVIDIA GeForce RTX 4070",
        description: "12 ГБ відеопам'яті",
        minPower: 650,
        price: 25000
    },
    {
        category: "ram",
        name: "DDR4 16 ГБ",
        description: "2 x 8 ГБ, 3200 МТ/с",
        memory: "DDR4",
        price: 1800
    },
    {
        category: "ram",
        name: "DDR5 32 ГБ",
        description: "2 x 16 ГБ, 6000 МТ/с",
        memory: "DDR5",
        price: 4500
    },
    {
        category: "storage",
        name: "SSD NVMe 1 ТБ",
        description: "M.2, PCIe",
        price: 2500
    },
    {
        category: "storage",
        name: "SSD NVMe 2 ТБ",
        description: "M.2, PCIe",
        price: 4200
    },
    {
        category: "psu",
        name: "Блок живлення 550 Вт",
        description: "ATX, 550 Вт",
        power: 550,
        price: 2300
    },
    {
        category: "psu",
        name: "Блок живлення 750 Вт",
        description: "ATX, 750 Вт",
        power: 750,
        price: 3800
    },
    {
        category: "case",
        name: "Корпус Basic",
        description: "Midi Tower, ATX / Micro-ATX",
        price: 1800
    },
    {
        category: "case",
        name: "Корпус Gaming",
        description: "Midi Tower, ATX / Micro-ATX",
        price: 3200
    }
];

const categories = [
    "cpu",
    "motherboard",
    "gpu",
    "ram",
    "storage",
    "psu",
    "case"
];

const catalogList = document.getElementById("catalog-list");
const builderForm = document.getElementById("builder-form");
const selectedComponents = document.getElementById("selected-components");
const compatibilityElement = document.getElementById("compatibility");
const totalElement = document.getElementById("total");

const catalogNote = document.createElement("p");

catalogNote.textContent =
    "Фотографії ілюстративні. Ціни є умовними.";

catalogList.parentElement.insertBefore(catalogNote, catalogList);

function renderCatalog() {
    catalogList.textContent = "";

    components.forEach(component => {
        const card = document.createElement("article");
        card.className = "component-card";

        const image = document.createElement("img");

        image.src = "images/" + component.category + ".jpeg";
        image.alt = "";
        image.loading = "lazy";

        const title = document.createElement("h3");
        title.textContent = component.name;

        const description = document.createElement("p");
        description.textContent = component.description;

        const price = document.createElement("p");
        price.className = "component-price";
        price.textContent = component.price + " грн";

        card.appendChild(image);
        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(price);

        catalogList.appendChild(card);
    });
}

function fillSelects() {
    components.forEach((component, index) => {
        const select = document.getElementById(component.category);
        const option = document.createElement("option");

        option.value = index;
        option.textContent =
            component.name + " — " + component.price + " грн";

        select.appendChild(option);
    });
}

function checkCompatibility(selected, count) {
    const errors = [];

    if (selected.cpu && selected.motherboard) {
        if (selected.cpu.socket !== selected.motherboard.socket) {
            errors.push(
                "Несумісні сокети процесора та материнської плати."
            );
        }
    }

    if (selected.ram && selected.motherboard) {
        if (selected.ram.memory !== selected.motherboard.memory) {
            errors.push(
                "Материнська плата не підтримує обраний тип пам'яті."
            );
        }
    }

    if (selected.gpu && selected.psu) {
        if (selected.psu.power < selected.gpu.minPower) {
            errors.push(
                "Недостатня потужність блока живлення."
            );
        }
    }

    if (errors.length > 0) {
        compatibilityElement.textContent = errors.join(" ");
        compatibilityElement.style.color = "#a94442";
    } else if (count === categories.length) {
        compatibilityElement.textContent =
            "Базову перевірку сумісності пройдено.";

        compatibilityElement.style.color = "#26733d";
    } else {
        compatibilityElement.textContent =
            "Оберіть усі комплектуючі для завершення перевірки.";

        compatibilityElement.style.color = "#263445";
    }
}

function updateConfiguration() {
    let total = 0;
    let count = 0;

    const selected = {};

    selectedComponents.textContent = "";

    categories.forEach(category => {
        const select = document.getElementById(category);

        if (select.value !== "") {
            const component = components[Number(select.value)];

            selected[category] = component;

            total += component.price;
            count++;

            const item = document.createElement("li");

            item.textContent =
                component.name + " — " + component.price + " грн";

            selectedComponents.appendChild(item);
        }
    });

    if (count === 0) {
        const item = document.createElement("li");

        item.textContent = "Комплектуючі ще не обрано.";

        selectedComponents.appendChild(item);
    }

    totalElement.textContent = total;

    checkCompatibility(selected, count);
}

function resetConfiguration(event) {
    event.preventDefault();

    categories.forEach(category => {
        document.getElementById(category).value = "";
    });

    updateConfiguration();
}

builderForm.addEventListener("change", updateConfiguration);
builderForm.addEventListener("reset", resetConfiguration);

renderCatalog();
fillSelects();
updateConfiguration();