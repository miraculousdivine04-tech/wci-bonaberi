const homeCellZones = [
    { id: 1, titleFr: "Ancien route – Bonassama", titleEn: "Ancien route – Bonassama" },
    { id: 2, titleFr: "Bonendale carrefour 105", titleEn: "Bonendale Junction 105" },
    { id: 3, titleFr: "4 étages, carrefour Mutzig", titleEn: "4 Floors, Mutzig Junction" },
    { id: 4, titleFr: "Mabanda", titleEn: "Mabanda" }
];

const homeCells = [
    { zone: 1, pasteur: "Pst Bernard", nom: "EDEN", localisation_fr: "Petite Marche Baoba", localisation_en: "Petite Marche Baoba", responsable: "Sis Peace", assistant: "", contact: ["650441440"], published: true },
    { zone: 1, pasteur: "Pst Bernard", nom: "POWER HOUSE", localisation_fr: "Fin Goudron Bonamikano ; Cité Ekambi", localisation_en: "Fin Goudron Bonamikano ; Cité Ekambi", responsable: "Sis Sheilla", assistant: "", contact: ["677187387"], published: true },
    { zone: 1, pasteur: "Pst Bernard", nom: "SHEKINAH GLORY", localisation_fr: "Fin Goudron Bonamikano ; immeuble antenne, 1er étage", localisation_en: "Fin Goudron Bonamikano ; antenna building, 1st floor", responsable: "Bro Christopher", assistant: "", contact: ["678499818"], published: true },
    { zone: 1, pasteur: "Pst Bernard", nom: "ZOE", localisation_fr: "Fin Goudron Bonamikano ; immeuble antenne, dernier étage", localisation_en: "Fin Goudron Bonamikano ; antenna building, last floor", responsable: "Pst Bernard", assistant: "Sis Mirielle", contact: ["674913613"], published: true },
    { zone: 1, pasteur: "Pst Lion", nom: "RESTORATION HOUSE", localisation_fr: "En face de Boulangerie Lycée, à côté de ATLANTA", localisation_en: "Opposite Boulangerie Lycée, beside ATLANTA", responsable: "Sis Epote", assistant: "", contact: ["678791666"], published: true },
    { zone: 1, pasteur: "Pst Lion", nom: "WINNERS", localisation_fr: "Locaux de l'église", localisation_en: "CHURCH Premises", responsable: "Bro Collins", assistant: "", contact: ["670213375"], published: true },
    { zone: 1, pasteur: "Pst Lion", nom: "MAISON DE GLOIRE", localisation_fr: "En face du Lycée Bilingue", localisation_en: "Opposite Lycée Bilingue", responsable: "Pst Lion", assistant: "Sis Samira", contact: ["650989292"], published: true },
    { zone: 1, pasteur: "Pst Lion", nom: "OPEN DOORS", localisation_fr: "Derrière Boulangerie Lycée, Rue Mpondo", localisation_en: "Behind Boulangerie Lycée, Rue Mpondo", responsable: "Bro Davidson", assistant: "", contact: ["675230284", "677530309"], published: true },
    { zone: 1, pasteur: "Pst Mylord", nom: "GOOD NEWS", localisation_fr: "Bonassama Ecole", localisation_en: "Bonassama Ecole", responsable: "Bro Derick", assistant: "", contact: ["677150959"], published: true },
    { zone: 1, pasteur: "Pst Divine", nom: "HONOR", localisation_fr: "CNPS (Eneo Roi Bell)", localisation_en: "CNPS (Eneo Roi Bell)", responsable: "Elder Yvette", assistant: "", contact: ["650753529"], published: true },
    { zone: 1, pasteur: "Pst Divine", nom: "NEW ERA", localisation_fr: "Ancien route, en face de Sonel", localisation_en: "Ancien route, opposite Sonel", responsable: "Pst Divine", assistant: "Sis Elvira", contact: ["679833018"], published: true },
    { zone: 1, pasteur: "Pst Yannick", nom: "VICTOIRE", localisation_fr: "Carrefour Membre, après Olive school", localisation_en: "Membre Junction, after Olive school", responsable: "Pst Yannick", assistant: "", contact: ["674770632"], published: true },
    { zone: 1, pasteur: "Pst Yannick", nom: "CHARITY", localisation_fr: "NATURE (à confirmer)", localisation_en: "NATURE (to be confirmed)", responsable: "Sis Hycintha", assistant: "", contact: ["671571056"], published: true },
    { zone: 1, pasteur: "Pst Peter 2", nom: "LYON OF JUDAH", localisation_fr: "Bell, face Contenaire Bleu", localisation_en: "Bell, facing Contenaire Bleu", responsable: "Pst Peter 2", assistant: "Bro Ernest", contact: ["675563487"], published: true },
    { zone: 1, pasteur: "Pst Peter 2", nom: "LOVE", localisation_fr: "AD LUCEM (entrée)", localisation_en: "AD LUCEM (entrance)", responsable: "Dcns Regina", assistant: "", contact: ["679727022"], published: true },

    { zone: 2, pasteur: "Pst Francis", nom: "CANAAN LAND", localisation_fr: "Bonandale ; derrière Blessing Petrol Station", localisation_en: "Bonandale ; behind Blessing Petrol Station", responsable: "Pst Francis", assistant: "", contact: ["650760401"], published: true },
    { zone: 2, pasteur: "Pst Emmanuel", nom: "SOLUTION", localisation_fr: "Bonendale, Contenaire Blanc", localisation_en: "Bonendale, Contenaire Blanc", responsable: "", assistant: "", contact: [], published: true },
    { zone: 2, pasteur: "Pst Emmanuel", nom: "JEHOVA RAPHA", localisation_fr: "Carrefour Gabonaise à 105", localisation_en: "Gabonaise Junction at 105", responsable: "Sis Sarah", assistant: "", contact: ["653461521"], published: true },

    { zone: 3, pasteur: "Pst Achu", nom: "PROSPERITY", localisation_fr: "Entre Pilot", localisation_en: "Between Pilot", responsable: "Sis Fidel", assistant: "", contact: ["683183881"], published: true },
    { zone: 3, pasteur: "Pst Achu", nom: "JOY", localisation_fr: "4 Etages, après Ecole Vocation", localisation_en: "4 Etages, after Ecole Vocation", responsable: "Bro Bryan", assistant: "", contact: ["670949125"], published: true },
    { zone: 3, pasteur: "Pst Achu", nom: "HARVEST", localisation_fr: "Entrée Ecole Pilote SODIKO", localisation_en: "Entrance to Ecole Pilote SODIKO", responsable: "Pst Achu", assistant: "Bro Prince", contact: ["677125278"], published: true },
    { zone: 3, pasteur: "Pst Samuel", nom: "JOIE ET ALLEGRESSE", localisation_fr: "METALUX (entrée)", localisation_en: "METALUX (entrance)", responsable: "Bro Junior E.", assistant: "", contact: ["677292723"], published: true },
    { zone: 3, pasteur: "Pst Samuel", nom: "JOSHUA", localisation_fr: "Barrière Bouba", localisation_en: "Barrière Bouba", responsable: "Bro Cornelius", assistant: "", contact: ["672253301"], published: true },
    { zone: 3, pasteur: "Pst Samuel", nom: "ROYAL", localisation_fr: "Washington Bamboutous", localisation_en: "Washington Bamboutous", responsable: "Pst Douala", assistant: "Sis Aurelle", contact: ["651475909"], published: true },
    { zone: 3, pasteur: "Pst Joseph", nom: "ENTHRONMENT", localisation_fr: "Chefferie Supérieure SODIKO", localisation_en: "Chefferie Supérieure SODIKO", responsable: "Pst Joseph", assistant: "Paa Uche", contact: ["677804927"], published: true },
    { zone: 3, pasteur: "Pst Joseph", nom: "DOMINION", localisation_fr: "Derrière Mayor", localisation_en: "Behind Mayor", responsable: "Sis Alix", assistant: "", contact: ["650404764"], published: true },
    { zone: 3, pasteur: "Pst Arnold / Pst Prosper", nom: "GRACE (2)", localisation_fr: "CERICAM Nestle", localisation_en: "CERICAM Nestle", responsable: "Bro Samuel V.", assistant: "", contact: ["674786968"], published: true },
    { zone: 3, pasteur: "Pst Arnold / Pst Prosper", nom: "HOPE (ESPOIR)", localisation_fr: "Derrière Nestle, 1re entrée", localisation_en: "Behind Nestle, 1st entrance", responsable: "Pst Arnold", assistant: "Bro Valler", contact: ["697222887"], published: true },
    { zone: 3, pasteur: "Pst Arnold / Pst Prosper", nom: "FAVOUR", localisation_fr: "Carrefour Musique", localisation_en: "Musique Junction", responsable: "Bro Etienne", assistant: "", contact: ["676168594"], published: true },

    { zone: 4, pasteur: "Pst Malachie", nom: "GLORY", localisation_fr: "Mabanda, Carrefour Wamba", localisation_en: "Mabanda, Wamba Junction", responsable: "Sis Helene", assistant: "", contact: ["676219964"], published: true },
    { zone: 4, pasteur: "Pst Malachie", nom: "PENIEL", localisation_fr: "Grand Hangar Bloc 7", localisation_en: "Grand Hangar Bloc 7", responsable: "Pst Malachie", assistant: "", contact: ["678523159"], published: true },
    { zone: 4, pasteur: "Pst Malachie", nom: "GRACE (1)", localisation_fr: "Forêt Bar", localisation_en: "Forêt Bar", responsable: "", assistant: "", contact: [], published: true },
    { zone: 4, pasteur: "Pst Malachie", nom: "ESPOIR (2)", localisation_fr: "Forêt Bar ; en face de la mosquée ; ancien poste de police", localisation_en: "Forêt Bar ; opposite the mosque ; former police station", responsable: "Bro Solomon", assistant: "", contact: ["679259492"], published: true },
    { zone: 4, pasteur: "Pst Daniel", nom: "LIGHT", localisation_fr: "Carrefour Ewane, depuis Carrefour Masters", localisation_en: "Ewane Junction, from Masters Junction", responsable: "Pst Daniel", assistant: "", contact: ["654962166"], published: true },
    { zone: 4, pasteur: "Pst Daniel", nom: "LIBERATION", localisation_fr: "Entrée Excellence", localisation_en: "Entrance to Excellence", responsable: "Bro Martin", assistant: "", contact: ["676104138"], published: true },

    { zone: null, pasteur: "Pst Marnous", nom: "ARK OF GOD", localisation_fr: "Domicile Raphael Ngwelle", localisation_en: "Raphael Ngwelle's home", responsable: "Pst Sabastine", assistant: "Sis Joyce", contact: ["674709747"], published: false },
    { zone: null, pasteur: "Pst Marnous", nom: "WISDOM FROM ABOVE", localisation_fr: "Volvo Ngwele", localisation_en: "Volvo Ngwele", responsable: "Bro Betrand", assistant: "", contact: ["651088937"], published: false }
];

function translateTitle(title, language) {
    const titles = {
        Pst: language === "fr" ? "Pasteur" : "Pastor",
        Sis: language === "fr" ? "Sœur" : "Sister",
        Bro: language === "fr" ? "Frère" : "Brother",
        Dcns: language === "fr" ? "Diaconesse" : "Deaconess"
    };
    return title.replace(/\b(Pst|Sis|Bro|Dcns)\b/g, (abbreviation) => titles[abbreviation]);
}

function appendText(parent, tagName, className, text) {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    element.textContent = text;
    parent.append(element);
    return element;
}

function renderHomeCells() {
    const container = document.getElementById("home-cells-zones");
    if (!container) return;

    const language = document.documentElement.lang === "fr" ? "fr" : "en";
    const labels = language === "fr"
        ? { location: "Localisation", leader: "Responsable", pastor: "Pasteur de zone", assistant: "Assistant(e)", contact: "Contact", call: "Appeler", coming: "À venir / Coming soon" }
        : { location: "Location", leader: "Leader", pastor: "Zonal Pastor", assistant: "Assistant", contact: "Contact", call: "Call", coming: "Coming soon / À venir" };

    homeCellZones.forEach((zone) => {
        const cells = homeCells.filter((cell) => cell.published && cell.zone === zone.id);
        const details = document.createElement("details");
        details.className = "cell-zone";

        const summary = document.createElement("summary");
        summary.textContent = `Zone ${zone.id} : ${zone.titleFr} / Zone ${zone.id}: ${zone.titleEn} (${cells.length})`;
        details.append(summary);

        const list = document.createElement("div");
        list.className = "cell-zone-list";

        cells.forEach((cell) => {
            const card = document.createElement("article");
            card.className = "cellule-card";
            appendText(card, "h3", "cellule-title", cell.nom);

            const location = document.createElement("p");
            location.className = "cell-zone-field";
            const locationLabel = document.createElement("strong");
            locationLabel.textContent = `${labels.location} / ${language === "fr" ? "Location" : "Localisation"} : `;
            location.append(locationLabel, document.createTextNode(`${cell.localisation_fr} / ${cell.localisation_en}`));
            card.append(location);

            const leader = document.createElement("p");
            leader.className = "cell-zone-field";
            const leaderLabel = document.createElement("strong");
            leaderLabel.textContent = `${labels.leader} / ${language === "fr" ? "Leader" : "Responsable"} : `;
            leader.append(leaderLabel, document.createTextNode(cell.responsable ? translateTitle(cell.responsable, language) : labels.coming));
            card.append(leader);

            const pastor = document.createElement("p");
            pastor.className = "cell-zone-field";
            const pastorLabel = document.createElement("strong");
            pastorLabel.textContent = `${labels.pastor} / ${language === "fr" ? "Zonal Pastor" : "Pasteur de zone"} : `;
            pastor.append(pastorLabel, document.createTextNode(translateTitle(cell.pasteur, language)));
            card.append(pastor);

            if (cell.assistant) {
                const assistant = document.createElement("p");
                assistant.className = "cell-zone-field";
                const assistantLabel = document.createElement("strong");
                assistantLabel.textContent = `${labels.assistant} / ${language === "fr" ? "Assistant" : "Assistant(e)"} : `;
                assistant.append(assistantLabel, document.createTextNode(translateTitle(cell.assistant, language)));
                card.append(assistant);
            }

            const contacts = document.createElement("div");
            contacts.className = "cell-zone-contacts";
            appendText(contacts, "strong", "", `${labels.contact} / ${language === "fr" ? "Contact" : "Contact"} :`);
            if (cell.contact.length) {
                cell.contact.forEach((number) => {
                    const internationalNumber = `+237${number}`;
                    const actions = document.createElement("div");
                    actions.className = "cell-zone-actions";
                    const call = document.createElement("a");
                    call.href = `tel:${internationalNumber}`;
                    call.textContent = `${labels.call} / ${language === "fr" ? "Call" : "Appeler"} ${internationalNumber}`;
                    const whatsapp = document.createElement("a");
                    whatsapp.href = `https://wa.me/237${number}`;
                    whatsapp.target = "_blank";
                    whatsapp.rel = "noopener noreferrer";
                    whatsapp.textContent = "WhatsApp";
                    actions.append(call, whatsapp);
                    contacts.append(actions);
                });
            } else {
                appendText(contacts, "span", "cell-zone-coming", labels.coming);
            }
            card.append(contacts);
            list.append(card);
        });

        details.append(list);
        container.append(details);
    });
}

renderHomeCells();
