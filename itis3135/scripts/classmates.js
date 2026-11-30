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

            // Class used to apply consistent styling to each classmate card.
            card.className = "classmate-card";

            const fullName = [data.firstName, data.lastName]
                .filter(Boolean).join(" ") || username;

            const mascot = [data.adjectives, data.animal]
                .filter(Boolean).join(" ");

            if (data.img) {
                const picture = document.createElement("img");
                picture.src = data.img;
                picture.alt = data.pictureAlt || `Photo of ${fullName}`;
                picture.loading = "lazy";
                card.appendChild(picture);
            }

            const name = document.createElement("h3");
            name.textContent = mascot
                ? `${fullName} | ${mascot}`
                : fullName;
            card.appendChild(name);

            if (data.quote) {
                const quote = document.createElement("p");
                quote.textContent = data.quoteAuthor
                    ? `"${data.quote}" — ${data.quoteAuthor}`
                    : `"${data.quote}"`;
                card.appendChild(quote);
            }

            container.appendChild(card);
        }

        loading.hidden = true;

    } catch (error) {
        loading.textContent = "Unable to load classmates. Please try again later.";
    }
}

loadClassmates();