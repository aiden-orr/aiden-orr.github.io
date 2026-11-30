async function loadClassmates() {
    const container = document.getElementById("classmate-container");
    const loading = document.getElementById("loading");

    try {
        const response = await fetch("https://intro-form.tommyhost.ing/");

        if (!response.ok) {
            throw new Error("Unable to retrieve introductions.");
        }

        const all = await response.json();

        for (const username in all) {
            const data = all[username].introductionData;

            if (!data) {
                continue;
            }

            const card = document.createElement("article");
            card.className = "classmate-card";

            if (data.img) {
                const picture = document.createElement("img");
                picture.src = data.img;
                picture.alt = username;
                picture.loading = "lazy";
                card.appendChild(picture);
            }

            const name = document.createElement("h3");

            name.textContent = [
                data.firstName,
                data.lastName
            ].filter(Boolean).join(" ") || username;

            card.appendChild(name);

            for (const [key, value] of Object.entries(data)) {
                if (
                    /mascot|animal|quote|background|caption/i.test(key) &&
                    typeof value === "string" &&
                    value.trim() !== ""
                ) {
                    const paragraph = document.createElement("p");
                    paragraph.textContent = value;
                    card.appendChild(paragraph);
                }
            }

            container.appendChild(card);
        }

        loading.hidden = true;

    } catch (error) {
        loading.textContent = "Unable to load classmates. Please try again later.";
    }
}

loadClassmates();