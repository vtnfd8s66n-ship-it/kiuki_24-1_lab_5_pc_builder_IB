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
        description: "2 x 8 ГБ, 3200 МГц",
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

const catalogList = document.getElementById("catalog-list");

function renderCatalog() {
    catalogList.textContent = "";

    components.forEach(component => {
        const card = document.createElement("article");
        card.className = "component-card";

        const title = document.createElement("h3");
        title.textContent = component.name;

        const description = document.createElement("p");
        description.textContent = component.description;

        const price = document.createElement("p");
        price.className = "component-price";
        price.textContent = component.price + " грн";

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

renderCatalog();
fillSelects();