const ACCESS_CODE = "MAJKEL123";

const trips = [
  {
    id: 1,
    title: "Parking (Maluch)",
    photo: "maluch.jpg",
    description:
      "Przypomnijcie sobie, jak lataliście bokiem Maluchem po pakingu. Fiat 126p to nie był tylko samochód - to członek rodziny nad którym spędzało się więcej czasu naprawiając go, niż nim jeżdżąc. Udajcie się w to miejsce, aby powspominać stare czasy.",
    requiredPhotos: [
      "Parking lub to, co jest w miejscu parkingu.",
      "Rodzice udający \"latanie\" po parkingu bez auta.",
      "Dowolny kadr.",
    ],
  },
  {
    id: 2,
    title: "Pierwsze wakacje",
    photo: "wakacje.jpg",
    description:
      "Pierwszy wspólny wyjazd w składzie Mama i Tata! Początek Waszych \"naszych wakacji\". Wróćcie w tamte okolice i pokażcie, że macie znów po 20 lat!",
    requiredPhotos: [
      "Tabliczka miejscowości (docelowej lub najbliższej możliwej).",
      "Wspólne \"piwko w plenerze\" (może być bezalkoholowe).",
      "Dowolny kadr.",
    ],
  },
  {
    id: 3,
    title: "Pierwsze wspólne mieszkanie",
    photo: "mieszkanie.jpg",
    description:
      "Pierwsze wspólne cztery ściany. Nieważne czy własne, czy wynajmowane - ktoś musiał wynieść śmieci.",
    requiredPhotos: [
      "Rodzice przy wejściu do klatki.",
      "Widok naprzeciwko wejścia do klatki.",
      "Dowolny kadr.",
    ],
  },
  {
    id: 4,
    title: "Aktualny dom",
    photo: "dom.png",
    description:
      "Tu i teraz: Wasza obecna baza operacyjna. Miejsce, w którym dzieje się codzienność.",
    requiredPhotos: [
      "Rodzice przed drzwiami wejściowymi.",
      "Widok z tarasu.",
      "Dowolny kadr.",
    ],
  },
  {
    id: 5,
    title: "\"Cieno, acio\" - Wałbrzych",
    photo: "walbrzych.jpg",
    description:
      "Tunel, który pamiętają już dorosłe dzieci. Klasyk wycieczek i miejsce, gdzie zawsze było \"cieno...\" a potem \"ACIO!\".",
    requiredPhotos: [
      "Rodzice pod tunelem, w cieniu.",
      "Rodzice za tunelem, w słońcu.",
      "Dowolny kadr.",
    ],
  },
  {
    id: 6,
    title: "Las w Karczowiskach",
    photo: "karczowiska.jpg",
    description:
      "Najlepszy las na wyciągnięcie ręki. Miejsce znane na pamięć, ale za każdym razem działa tak samo dobrze.",
    requiredPhotos: [
      "Rodzinka w altance.",
      "Młode - stare sosny.",
      "Dowolny kadr.",
    ],
  },
  {
    id: 7,
    title: "Ślęża",
    photo: "sleza.jpg",
    description:
      "Wejście na Ślężę jak dawniej. Tradycja musi się zgadzać, a jeśli zegarki z cukierków istnieją - obowiązkowo dla każdego! Najlepiej w dobrą pogodę, żeby w końcu udało się zobaczyć to morze!",
    requiredPhotos: [
      "Widok ze Ślęży na \"morze\".",
      "Cukierkowe zegarki na nadgarstkach.",
      "Dowolny kadr.",
    ],
  },
  {
    id: 8,
    title: "Rowery",
    photo: "rowery.jpg",
    description:
      "Dorosłe dzieci już swoje wycierpiały - czas na Kacpra! Rodzinna wycieczka rowerowa, gdziekolwiek. 40 kilometrów (lub mniej, jeśli Kacper zacznie negocjacje skrócenia dystansu).",
    requiredPhotos: [
      "Marudzący Kacper.",
      "Trzy rowery obok siebie.",
      "Dowolny kadr.",
    ],
  },
  {
    id: 9,
    title: "Giuseppe",
    photo: "giuseppe.png",
    description:
      "Domowe gastro-szaleństwo: dziś rządzi Giuseppe. Liczy się zapach i chrupiące brzegi. Kontrolujcie czas, żeby nie wyszedł węgiel!",
    requiredPhotos: [
      "Pizza w piekarniku przez szybę.",
      "Walka o ostatni kawałek.",
      "Dowolny kadr.",
    ],
  },
  {
    id: 10,
    title: "Narty",
    photo: "narty.jpg",
    description:
      "Narty jak kiedyś co roku. Liczy się tradycja, nie miejsce. Zalecany termin realizacji: lato, żeby się ciężej zjeżdżało.",
    requiredPhotos: [
      "Stok z góry.",
      "Cała rodzinka w śniegu.",
      "Dowolny kadr.",
    ],
  },
  {
    id: 11,
    title: "Morze (Międzyzdroje)",
    photo: "morze.jpg",
    description:
      "Krótka akcja: morze na 1 dzień w wolny weekend. Bez spiny - spacer, kawa, lody, wiatr we włosach i zdrowy jod.",
    requiredPhotos: [
      "Piasek i morze.",
      "Kawa lub lody.",
      "Dowolny kadr.",
    ],
  },
  {
    id: 12,
    title: "Jakuszyce - biegówki",
    photo: "jakuszyce.jpg",
    description:
      "Jakuszyce to mekka biegówek. Sport to zdrowie. Czas ruszać w drogę, NA ORLE!",
    requiredPhotos: [
      "Kijki wbite w śnieg.",
      "Trasa przed sobą.",
      "Dowolny kadr.",
    ],
  },
];

const app = document.getElementById("app");
const toast = document.getElementById("toast");
const noteTimers = new Map();

const STORAGE = {
  status: (id) => `kadrownik_status_${id}`,
  note: (id) => `kadrownik_note_${id}`,
  unlocked: "kadrownik_unlocked",
};

const showToast = (message) => {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
};

const isUnlocked = () => localStorage.getItem(STORAGE.unlocked) === "1";

const getStatus = (id) => localStorage.getItem(STORAGE.status(id)) || "todo";

const setStatus = (id, status) => {
  localStorage.setItem(STORAGE.status(id), status);
};

const getNote = (id) => localStorage.getItem(STORAGE.note(id)) || "";

const setNote = (id, value) => {
  localStorage.setItem(STORAGE.note(id), value);
};

const getTripFromHash = () => {
  const match = window.location.hash.match(/#trip\/(\d+)/);
  if (!match) return null;
  const id = Number(match[1]);
  return trips.find((trip) => trip.id === id) || null;
};

const preloadImage = (src) => {
  const img = new Image();
  img.src = src;
};

const renderAccess = () => {
  app.innerHTML = `
    <section class="access">
      <div class="access-card">
        <h1>KADROWNIK</h1>
        <p>To prywatny prezent. Wpisz kod dostępu, aby zobaczyć wyzwania.</p>
        <label for="access-code" class="section-title">Wpisz kod dostępu</label>
        <input id="access-code" type="password" autocomplete="off" />
        <button class="button primary" id="access-btn">Wejdź</button>
      </div>
    </section>
  `;

  const input = document.getElementById("access-code");
  const button = document.getElementById("access-btn");

  const attempt = () => {
    if (input.value.trim() === ACCESS_CODE) {
      localStorage.setItem(STORAGE.unlocked, "1");
      showToast("Dostęp przyznany. Miłej zabawy!");
      window.location.hash = "";
      render();
    } else {
      showToast("Niepoprawny kod. Spróbuj ponownie.");
      input.focus();
    }
  };

  button.addEventListener("click", attempt);
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      attempt();
    }
  });
  input.focus();
};

const buildStatusBadge = (status) => {
  const isDone = status === "done";
  return `<span class="badge ${isDone ? "done" : "todo"}">${
    isDone ? "ZROBIONE" : "NIEZROBIONE"
  }</span>`;
};

const renderMain = () => {
  const cards = trips
    .map((trip) => {
      const status = getStatus(trip.id);
      return `
        <article class="card" tabindex="0" role="button" data-id="${trip.id}" aria-label="${trip.title}">
          <img src="${trip.photo}" alt="${trip.title}" loading="lazy" />
          <div class="card-content">
            <h3>${trip.title}</h3>
            ${buildStatusBadge(status)}
          </div>
        </article>
      `;
    })
    .join("");

  app.innerHTML = `
    <main class="container">
      <header class="header">
        <h1>KADROWNIK</h1>
        <div class="hint">
          Wskazówka: Nie ma narzuconej kolejności ani terminów. Nie musicie robić jednego zadania na miesiąc. Realizujcie wyzwania w swoim tempie i w dowolnym układzie – pełna swoboda!
        </div>
      </header>
      <section class="actions">
        <button class="button" id="export-btn">Eksportuj postępy</button>
        <button class="button" id="import-btn">Importuj postępy</button>
        <input type="file" id="import-file" accept="application/json" hidden />
      </section>
      <section class="grid" aria-label="Lista wycieczek">
        ${cards}
      </section>
    </main>
  `;

  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", () => {
      window.location.hash = `#trip/${card.dataset.id}`;
    });
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        window.location.hash = `#trip/${card.dataset.id}`;
      }
    });
  });

  const exportBtn = document.getElementById("export-btn");
  const importBtn = document.getElementById("import-btn");
  const importFile = document.getElementById("import-file");

  exportBtn.addEventListener("click", () => {
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      statuses: Object.fromEntries(
        trips.map((trip) => [trip.id, getStatus(trip.id)])
      ),
      notes: Object.fromEntries(trips.map((trip) => [trip.id, getNote(trip.id)])),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "kadrownik-backup.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("Eksport gotowy. Plik został pobrany.");
  });

  importBtn.addEventListener("click", () => {
    importFile.click();
  });

  importFile.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (data.statuses) {
          Object.entries(data.statuses).forEach(([id, status]) => {
            if (status === "done" || status === "todo") {
              setStatus(id, status);
            }
          });
        }
        if (data.notes) {
          Object.entries(data.notes).forEach(([id, note]) => {
            setNote(id, note || "");
          });
        }
        showToast("Import zakończony sukcesem.");
        render();
      } catch (error) {
        showToast("Nie udało się wczytać pliku JSON.");
      }
    };
    reader.readAsText(file);
    event.target.value = "";
  });
};

const renderDetail = (trip) => {
  preloadImage(trip.photo);
  const status = getStatus(trip.id);
  const isDone = status === "done";

  app.innerHTML = `
    <section class="detail" style="background-image: url('${trip.photo}')">
      <article class="detail-card">
        <div class="detail-label">WYZWANIE FOTOGRAFICZNE</div>
        <h2>${trip.title}</h2>
        <p class="detail-description">${trip.description}</p>

        <div class="section-title">WYMAGANE ZDJĘCIA</div>
        <div class="requirements">
          ${trip.requiredPhotos
            .map(
              (item, index) => `
            <div class="requirement">
              <span>${index + 1}</span>
              <div>${item}</div>
            </div>
          `
            )
            .join("")}
        </div>

        <div class="reminder">Przypomnienie: każde zdjęcie róbcie aparatem Kacpra.</div>

        <div class="section-title">NOTATKI (DLA WAS)</div>
        <textarea id="note" placeholder="Zapiszcie datę, wspomnienie lub zabawną sytuację...">${getNote(
          trip.id
        )}</textarea>

        <div class="detail-actions">
          <button class="button" id="back-btn">← Wróć</button>
          <button class="button ${isDone ? "danger" : "success"}" id="status-btn">
            ${isDone ? "COFNIJ ZROBIONE" : "OZNACZ JAKO ZROBIONE"}
          </button>
        </div>
      </article>
    </section>
  `;

  document.getElementById("back-btn").addEventListener("click", () => {
    window.location.hash = "";
  });

  document.getElementById("status-btn").addEventListener("click", () => {
    setStatus(trip.id, isDone ? "todo" : "done");
    showToast(isDone ? "Status cofnięty." : "Wycieczka oznaczona jako zrobiona!");
    render();
    window.location.hash = `#trip/${trip.id}`;
  });

  const note = document.getElementById("note");
  note.addEventListener("input", () => {
    clearTimeout(noteTimers.get(trip.id));
    const timer = setTimeout(() => {
      setNote(trip.id, note.value.trim());
      showToast("Notatka zapisana.");
    }, 400);
    noteTimers.set(trip.id, timer);
  });
};

const checkAccessFromUrl = () => {
  const params = new URLSearchParams(window.location.search);
  const code = params.get("kod");
  if (code && code === ACCESS_CODE) {
    localStorage.setItem(STORAGE.unlocked, "1");
  }
};

const render = () => {
  checkAccessFromUrl();
  if (!isUnlocked()) {
    renderAccess();
    return;
  }

  const trip = getTripFromHash();
  if (trip) {
    renderDetail(trip);
  } else {
    renderMain();
  }
};

window.addEventListener("hashchange", render);
window.addEventListener("load", render);
