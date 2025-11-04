
const fields = {
  pib: document.getElementById("pib"),
  birth: document.getElementById("birth"),
  address: document.getElementById("address"),
  email: document.getElementById("email"),
  telegram: document.getElementById("telegram")
};
const checkBtn = document.getElementById("checkForm");
const clearBtn = document.getElementById("clearForm");
const infoContent = document.getElementById("infoContent");

const regex = {
  pib: /^[А-ЯІЇЄҐA-Z][а-яіїєґa-z']+\s+[А-ЯІЇЄҐA-Z]\.\s*[А-ЯІЇЄҐA-Z]\.$/,
  birth: /^\d{2}\.\d{2}\.\d{4}$/,
  address: /^м\.\s*[\p{L}0-9\.,\-\s]+$/iu,
  email: /^[\w.-]+@[\w.-]+\.[A-Za-z]{2,}$/,
  telegram: /^@[A-Za-z0-9_]{3,}$/
};

function clearErrors() {
  for (let k in fields) fields[k].classList.remove("error");
}

function showInfoPanel(values) {
  infoContent.innerHTML = "";
  const dl = document.createElement("dl");
  dl.style.margin = "0";
  dl.style.lineHeight = "1.6";
  for (const [label, val] of Object.entries(values)) {
    const dt = document.createElement("dt");
    dt.textContent = label;
    dt.style.fontWeight = "700";
    const dd = document.createElement("dd");
    dd.textContent = val;
    dd.style.marginLeft = "0";
    dd.style.marginBottom = "8px";
    dl.appendChild(dt);
    dl.appendChild(dd);
  }
  infoContent.appendChild(dl);
}

checkBtn.addEventListener("click", () => {
  clearErrors();
  let valid = true;
  const values = {};
  const labels = {
    pib: "ПІБ:",
    birth: "Дата народження:",
    address: "Адреса:",
    email: "E-mail:",
    telegram: "Telegram:"
  };

  for (let key in fields) {
    const el = fields[key];
    const val = el.value.trim();
    if (!regex[key].test(val)) {
        el.classList.add("error");
        el.classList.remove("valid");
        valid = false;
        } else {
        el.classList.remove("error");
        el.classList.add("valid");
        values[labels[key]] = val;
}

  }

  if (valid) {
    showInfoPanel(values);
  } else {
    infoContent.innerHTML =
      "<p class='placeholder' style='color:#a00'>Є помилки у полях. Поля підсвічено червоним.</p>";
  }
});


clearBtn.addEventListener("click", () => {
  for (let k in fields) {
    fields[k].value = "";
    fields[k].classList.remove("error", "valid");
  }
  infoContent.innerHTML =
    '<p class="placeholder">Після успішної перевірки тут з\'явиться інформація...</p>';
});


const table = document.getElementById("colorTable");
const colorPicker = document.getElementById("colorPicker");
let num = 1;

for (let r = 0; r < 6; r++) {
  const tr = document.createElement("tr");
  for (let c = 0; c < 6; c++) {
    const td = document.createElement("td");
    td.textContent = num;
    const current = num;

    td.addEventListener("mouseenter", () => {
      if (current === 6) td.style.background = getRandomColor();
    });

    td.addEventListener("click", () => {
      if (current === 6) td.style.background = colorPicker.value;
    });

    td.addEventListener("dblclick", () => {
      if (current === 6) colorRectangle(r, c);
    });

    tr.appendChild(td);
    num++;
  }
  table.appendChild(tr);
}

function getRandomColor() {
  return (
    "#" +
    Math.floor(Math.random() * 16777215)
      .toString(16)
      .padStart(6, "0")
  );
}

function colorRectangle(startRow, startCol) {
  const rows = table.rows;
  for (let i = startRow; i < 6; i++) {
    for (let j = startCol; j < 6; j++) {
      rows[i].cells[j].style.background = getRandomColor();
    }
  }
}

for (let key in fields) {
  fields[key].addEventListener("input", () => {
    const el = fields[key];
    const val = el.value.trim();
    if (regex[key].test(val)) {
      el.classList.add("valid");
      el.classList.remove("error");
    } else {
      el.classList.remove("valid");
    }
  });
}
