// Application constants
const STORAGE_KEY = "grancan-pets";

const DEFAULT_PETS = [
    {
        id: 1,
        name: "Coco",
        species: "Perro",
        age: "2 años",
        image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=700&auto=format&fit=crop",
        description: "Un perro alegre y curioso que disfruta de los paseos y de la compañía."
    },
    {
        id: 2,
        name: "Luna",
        species: "Gato",
        age: "1 año",
        image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=700&auto=format&fit=crop",
        description: "Una gata tranquila que necesita un hogar paciente y lleno de cariño."
    },
    {
        id: 3,
        name: "Toby",
        species: "Perro",
        age: "4 años",
        image: "https://images.unsplash.com/photo-1552058089-8e7f2a6a4e7a?w=700&auto=format&fit=crop",
        description: "Sociable y atento. Le encanta explorar y aprender cosas nuevas."
    },
    {
        id: 4,
        name: "Milo",
        species: "Gato",
        age: "8 meses",
        image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=700&auto=format&fit=crop",
        description: "Un gatito juguetón que busca una familia con ganas de compartir juegos."
    },
    {
        id: 5,
        name: "Nala",
        species: "Perro",
        age: "3 años",
        image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=700&auto=format&fit=crop",
        description: "Cariñosa y activa. Necesita paseos diarios y compañía."
    },
    {
        id: 6,
        name: "Simba",
        species: "Conejo",
        age: "1 año",
        image: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=700&auto=format&fit=crop",
        description: "Un conejo tranquilo que necesita un espacio seguro y cuidados adecuados."
    }
];


const petList = document.getElementById("pet-list");
const petForm = document.getElementById("pet-form");
const petSearch = document.getElementById("pet-search");
const formTitle = document.getElementById("form-title");
const formMessage = document.getElementById("form-message");
const menuToggle = document.getElementById("menu-toggle");
const mainNavigation = document.getElementById("main-navigation");


let pets = loadPets();

// Load pets
function loadPets() {
    try {
        const savedPets = localStorage.getItem(STORAGE_KEY);

        return savedPets
            ? JSON.parse(savedPets)
            : [...DEFAULT_PETS];

    } catch (error) {
        console.error("No se pudieron cargar los animales guardados:", error);

        return [...DEFAULT_PETS];
    }
}

// Save pets as JSON
function savePets() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pets));
}

// Create a pet card
function createPetCard(pet) {

    const article = document.createElement("article");
    article.className = "pet-card";

    const image = document.createElement("img");
    image.src = pet.image;
    image.alt = `Fotografía de ${pet.name}`;
    image.loading = "lazy";

    image.addEventListener("error", () => {
        image.src = "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=700&auto=format&fit=crop";
    }, { once: true });

    const content = document.createElement("div");
    content.className = "pet-card-content";

    const name = document.createElement("h3");
    name.textContent = pet.name;

    const meta = document.createElement("p");
    meta.className = "pet-meta";
    meta.textContent = `${pet.species} · ${pet.age}`;

    const description = document.createElement("p");
    description.className = "pet-description";
    description.textContent = pet.description;

    const actions = document.createElement("div");
    actions.className = "pet-actions";

    const editButton = document.createElement("button");
    editButton.className = "edit-button";
    editButton.type = "button";
    editButton.textContent = "Editar";

    editButton.addEventListener("click", () => {
        editPet(pet.id);
    });

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.type = "button";
    deleteButton.textContent = "Eliminar";

    deleteButton.addEventListener("click", () => {
        deletePet(pet.id);
    });

    actions.append(editButton, deleteButton);

    content.append(
        name,
        meta,
        description,
        actions
    );

    article.append(image, content);

    return article;
}

// Read and display pets
function renderPets(searchTerm = "") {

    petList.replaceChildren();

    const normalizedTerm = searchTerm.trim().toLocaleLowerCase("es");

    const filteredPets = pets.filter((pet) => {

        return pet.name.toLocaleLowerCase("es").includes(normalizedTerm)
            || pet.species.toLocaleLowerCase("es").includes(normalizedTerm);

    });

    if (filteredPets.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-message";
        emptyMessage.textContent = "No se han encontrado animales con esa búsqueda.";

        petList.append(emptyMessage);

        return;
    }

    filteredPets.forEach((pet) => {
        petList.append(createPetCard(pet));
    });
}

// Reset the form
function resetForm() {

    petForm.reset();

    document.getElementById("pet-id").value = "";

    formTitle.textContent = "Añadir un animal";

    document.getElementById("save-button").textContent = "Guardar animal";
}

// Update an existing pet
function editPet(petId) {

    const pet = pets.find((item) => item.id === petId);

    if (!pet) {
        return;
    }

    document.getElementById("pet-id").value = pet.id;
    document.getElementById("pet-name").value = pet.name;
    document.getElementById("pet-species").value = pet.species;
    document.getElementById("pet-age").value = pet.age;
    document.getElementById("pet-image").value = pet.image;
    document.getElementById("pet-description").value = pet.description;

    formTitle.textContent = `Editar ficha de ${pet.name}`;

    document.getElementById("save-button").textContent = "Guardar cambios";

    formMessage.textContent = "Modifica los datos y pulsa «Guardar cambios».";

    document.getElementById("pet-name").focus();

    document.getElementById("adoptions").scrollIntoView({
        behavior: "smooth"
    });
}

// Delete a pet
function deletePet(petId) {

    const pet = pets.find((item) => item.id === petId);

    if (!pet || !window.confirm(`¿Seguro que quieres eliminar la ficha de ${pet.name}?`)) {
        return;
    }

    pets = pets.filter((item) => item.id !== petId);

    savePets();

    renderPets(petSearch.value);

    formMessage.textContent = `La ficha de ${pet.name} se ha eliminado.`;
}

// Create or update a pet
petForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const petId = document.getElementById("pet-id").value;

    const petData = {

        name: document.getElementById("pet-name").value.trim(),

        species: document.getElementById("pet-species").value,

        age: document.getElementById("pet-age").value.trim(),

        image: document.getElementById("pet-image").value.trim(),

        description: document.getElementById("pet-description").value.trim()

    };

    if (Object.values(petData).some((value) => !value)) {

        formMessage.textContent = "Completa todos los campos antes de guardar.";

        return;
    }

    // Update an existing pet
    if (petId) {

        const petIndex = pets.findIndex((pet) => pet.id === Number(petId));

        if (petIndex !== -1) {

            pets[petIndex] = {
                ...pets[petIndex],
                ...petData
            };

            formMessage.textContent = "La ficha se ha actualizado correctamente.";
        }

    } else {

        // Create a new pet
        const newPet = {

            id: Date.now(),

            ...petData

        };

        pets.push(newPet);

        formMessage.textContent = "El animal se ha añadido correctamente.";
    }

    savePets();

    renderPets(petSearch.value);

    resetForm();

});

// Handle form reset
petForm.addEventListener("reset", () => {

    window.setTimeout(() => {

        document.getElementById("pet-id").value = "";

        formTitle.textContent = "Añadir un animal";

        document.getElementById("save-button").textContent = "Guardar animal";

        formMessage.textContent = "";

    }, 0);

});

// Search pets
petSearch.addEventListener("input", () => {

    renderPets(petSearch.value);

});









// Initial application render
renderPets();