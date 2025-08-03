const randcolor = () => `hsl(${Math.floor(Math.random() * 360)}, 80%, 70%)`;

const randfont = () => {
	const fonts = ["Comic Sans MS", "Papyrus", "Impact", "Monaco", "Times"];
	return fonts[Math.floor(Math.random() * fonts.length)];
};

const randomqt = () => {
	const qts = [
		"404 Server refused ",
		"Job had one bro",
		"Get yo ugly fucking ass outta here",
		"Easily tempted are we?",
		"KYS",
	];
	return qts[Math.floor(Math.random() * qts.length)];
};

function baarish() {
	for (let i = 0; i < 69; i++) {
		// ?? i wonder
		const piece = document.createElement("div");
		piece.classList.add("confetti-piece");
		piece.style.background = randcolor();
		piece.style.left = `${Math.random() * 100}vw`;
		piece.style.animationDuration = `${1 + Math.random() * 1.5}s`;
		document.body.appendChild(piece);
		setTimeout(() => piece.remove(), 2500);
	}
}

function loader() {
	let bar = document.getElementById("loader-bar");
	if (!bar) {
		bar = document.createElement("div");
		bar.id = "loader-bar";
		document.body.appendChild(bar);
	}
	bar.style.width = "0";
	// biome-ignore lint/suspicious/noAssignInExpressions: <explanation>
	setTimeout(() => (bar.style.width = "100%"), 50);
	// biome-ignore lint/suspicious/noAssignInExpressions: <explanation>
	setTimeout(() => (bar.style.width = "0"), 2050);
}

const actions = {
	coloring() {
		document.body.style.background = randcolor();
	},
	confetti: baarish,
	fontSwap() {
		document.body.style.fontFamily = randfont();
	},
	loader,
	rotateTitle() {
		const h1 = document.querySelector("h1");
		if (h1) h1.style.transform = `rotate(${Math.random() * 360}deg)`;
	},
	hideImage() {
		const img = document.querySelector("img");
		if (img) img.classList.toggle("hidden");
	},
	duplicate(e) {
		const clone = e.target.cloneNode(true);
		e.target.after(clone);
	},
	resizeButtons() {
		const btns = [...document.querySelectorAll(".futility")];
		// biome-ignore lint/complexity/noForEach: <explanation>
		btns.forEach((b) => b.classList.toggle("jumbo"));
	},
	invert() {
		document.body.classList.toggle("invert");
	},
	randomQuote() {
		const q = document.getElementById("quote");
		if (q) q.textContent = randomqt();
	},
	spinImage() {
		const img = document.querySelector("img");
		if (img) img.style.transform = `rotate(${Math.random() * 720}deg)`;
	},
	rainbowBorder() {
		document.body.classList.toggle("rainbow");
	},
	scrambleText() {
		const p = document.querySelector(".tagline") || document.querySelector("p");
		if (!p) return;
		p.textContent = p.textContent
			.split("")
			.sort(() => 0.5 - Math.random())
			.join("");
	},
	tiltPage() {
		document.body.style.transform = `rotate(${Math.random() * 12 - 6}deg)`;
	},
	selfDestruct() {
		document.body.innerHTML =
			"<h2 style='text-align:center;margin-top:40vh;'>💥 The Exhibit Imploded! 💥</h2>";
		// phew
	},
};

function handleButtonClick(e) {
	if (!e.target.matches(".futility")) return;
	const action = e.target.dataset.action;
	if (actions[action]) actions[action](e);
}

document.addEventListener("DOMContentLoaded", () => {
	const allBtns = [...document.querySelectorAll(".futility")];
	// biome-ignore lint/complexity/noForEach: <explanation>
	allBtns.forEach((btn) => btn.addEventListener("click", handleButtonClick));

	const previewBtn = document.getElementById("preview-btn");
	const previewText = document.getElementById("preview-text");
	if (previewBtn) {
		previewBtn.addEventListener("click", () => {
			previewText.classList.remove("hidden");
			previewText.textContent = randomqt();
		});
	}

	const form = document.getElementById("subscribe-form");
	if (form) {
		form.addEventListener("submit", (e) => {
			e.preventDefault();
			const emailInput = document.getElementById("email");
			const msg = document.getElementById("form-message");
			if (emailInput.value.includes("@")) {
				msg.textContent = "Congrats, you subscribed to nothing!";
				msg.style.color = "green";
			} else {
				msg.textContent =
					"Invalid email! Please enter real email for this form";
				msg.style.color = "red";
			}
			msg.classList.remove("hidden");
			emailInput.value = "";
		});
	}
});
