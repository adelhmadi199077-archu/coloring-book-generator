const themes = {
  animals: ["أسد", "قطة", "فيل", "زرافة", "دب", "أرنب", "عصفور", "سمكة", "ثعلب", "غزال", "سلحفاة", "نحلة", "فراشة", "حصان", "بطريق", "دجاجة", "نعامة", "قرد", "ضفدع", "دلفين"],
  letters: ["ا", "ب", "ت", "ث", "ج", "ح", "خ", "د", "ر", "ز", "س", "ش", "ص", "ض", "ط", "ظ", "ع", "غ", "ف", "ق"],
  nature: ["شجرة", "زهرة", "قمر", "شمس", "سحابة", "غابة", "بحر", "جبال", "فراشة", "عصفور", "قوس قزح", "غيوم", "نبتة", "تفاحة", "برتقالة", "موزة", "صبار", "نجم", "البركة", "الحقل"]
};

function escapeXml(value) {
  return value.replace(/[<>&"']/g, char => ({
    "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;"
  }[char]));
}

function illustration(theme, index) {
  const shape = index % 4;
  if (theme === "letters") {
    const letter = themes.letters[index % themes.letters.length];
    return `<text x="105" y="153" text-anchor="middle" font-family="Arial" font-size="100" fill="none" stroke="#111" stroke-width="5">${escapeXml(letter)}</text>`;
  }
  if (theme === "nature") {
    if (shape === 0) {
      return `<circle cx="105" cy="85" r="28" fill="none" stroke="#111" stroke-width="4"/><line x1="105" y1="113" x2="105" y2="170" stroke="#111" stroke-width="4"/><ellipse cx="82" cy="135" rx="24" ry="12" fill="none" stroke="#111" stroke-width="4" transform="rotate(-35 82 135)"/><ellipse cx="128" cy="135" rx="24" ry="12" fill="none" stroke="#111" stroke-width="4" transform="rotate(35 128 135)"/>`;
    }
    if (shape === 1) {
      return `<circle cx="105" cy="115" r="23" fill="none" stroke="#111" stroke-width="4"/><ellipse cx="105" cy="72" rx="18" ry="30" fill="none" stroke="#111" stroke-width="4"/><ellipse cx="105" cy="158" rx="18" ry="30" fill="none" stroke="#111" stroke-width="4"/><ellipse cx="62" cy="115" rx="30" ry="18" fill="none" stroke="#111" stroke-width="4"/><ellipse cx="148" cy="115" rx="30" ry="18" fill="none" stroke="#111" stroke-width="4"/>`;
    }
  }
  const size = shape === 0 ? 62 : 54;
  return `
    <ellipse cx="105" cy="${116 + shape * 3}" rx="${size}" ry="${size - 12}" fill="none" stroke="#111" stroke-width="4"/>
    <circle cx="${105 - size + 8}" cy="${92 + shape * 3}" r="${shape === 2 ? 13 : 18}" fill="none" stroke="#111" stroke-width="4"/>
    <circle cx="${105 + size - 8}" cy="${92 + shape * 3}" r="${shape === 2 ? 13 : 18}" fill="none" stroke="#111" stroke-width="4"/>
    <circle cx="92" cy="111" r="4" fill="#111"/><circle cx="118" cy="111" r="4" fill="#111"/>
    <path d="M105 121 Q96 130 105 136 Q114 130 105 121" fill="none" stroke="#111" stroke-width="3"/>
    <path d="M105 136 Q105 148 105 154" fill="none" stroke="#111" stroke-width="3"/>
  `;
}

function pageSvg(theme, label, index) {
  const title = document.querySelector("#title").value.trim() || "كتاب التلوين";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" role="img" aria-label="${escapeXml(label)}">
    <rect width="210" height="297" fill="#fff"/>
    <text x="105" y="24" text-anchor="middle" font-family="Arial" font-size="10" fill="#111">${escapeXml(title)}</text>
    ${illustration(theme, index)}
    <text x="105" y="205" text-anchor="middle" font-family="Arial" font-size="14" font-weight="700" fill="#111">${escapeXml(label)}</text>
  </svg>`;
}

function generate() {
  const theme = document.querySelector("#theme").value;
  const count = Math.min(20, Math.max(1, Number(document.querySelector("#count").value) || 1));
  const labels = themes[theme];
  document.querySelector("#pages").innerHTML = Array.from({ length: count }, (_, index) => {
    const label = labels[index % labels.length];
    return `<article class="page">${pageSvg(theme, label, index)}</article>`;
  }).join("");
}

function download(name, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

document.querySelector("#generate").addEventListener("click", generate);
document.querySelector("#print").addEventListener("click", () => window.print());
document.querySelector("#downloadAll").addEventListener("click", () => {
  const pages = [...document.querySelectorAll(".page")];
  if (!pages.length) generate();
  document.querySelectorAll(".page").forEach((page, index) => {
    const svg = page.querySelector("svg").outerHTML;
    download(`coloring-page-${index + 1}.svg`, svg, "image/svg+xml");
  });
});

generate();
