import QRCodeStyling from "qr-code-styling";

const qr_types = document.querySelectorAll(".QR_type");
const input_forms = document.querySelectorAll(".input-form");
const locked_area = document.querySelector("#locked-area");

// theme
const themeToggle = document.querySelector("#theme-btn");
const themeIcon = themeToggle.querySelector("i");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
  document.body.classList.add("light-mode");
  themeIcon.classList.remove("fa-moon");
  themeIcon.classList.add("fa-sun");
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {
    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");
    localStorage.setItem("theme", "light");
  } else {
    themeIcon.classList.remove("fa-sun");
    themeIcon.classList.add("fa-moon");
    localStorage.setItem("theme", "dark");
  }
});

//

qr_types.forEach((type) => {
  type.addEventListener("click", () => {
    qr_types.forEach((item) => {
      item.classList.remove("active");
    });

    type.classList.add("active");

    locked_area.classList.add("unlocked");

    input_forms.forEach((form) => {
      form.hidden = true;
    });

    const selected_type = type.dataset.type;
    const selected_form = document.querySelector(`#form-${selected_type}`);

    if (selected_form) {
      selected_form.hidden = false;
    }

    update_qr();
  });
});

// qr code Elements
const qr_output = document.querySelector("#qr-output");

const foreground_color_picker = document.querySelector(
  "#foreground_color_picker",
);
const background_color_picker = document.querySelector(
  "#background_color_picker",
);

const foreground_color_text = document.querySelector("#foreground_color_text");
const background_color_text = document.querySelector("#background_color_text");

const qr_style = document.querySelector("#qr_style");
const corner_shape = document.querySelector("#corner_shape");
const dot_shape = document.querySelector("#dot_shape");
const output_size = document.querySelector("#output_size");
const logo_input = document.querySelector("#logo_input");

// QR Code
const qr_code = new QRCodeStyling({
  width: 300,
  height: 300,
  type: "svg",
  data: "S",
  margin: 10,
  dotsOptions: {
    color: "#2563eb",
    type: "square",
  },
  backgroundOptions: {
    color: "#ffffff",
  },
  cornersSquareOptions: {
    color: "#2563eb",
    type: "square",
  },
  cornersDotOptions: {
    color: "#2563eb",
    type: "square",
  },
});

// get data
function getQRData() {
  const activeType = document.querySelector(".QR_type.active")?.dataset.type;

  if (!activeType) {
    return "https://mediproten.github.io";
  }

  if (activeType === "url") {
    const url = document.querySelector("#data_input").value;
    if (url) {
      return url;
    }
    return "https://mediproten.github.io";
  }

  if (activeType === "text") {
    const text = document.querySelector("#text_input").value;
    if (text) {
      return text;
    }
    return "Text";
  }

  if (activeType === "email") {
    const email = document.querySelector("#email_address").value;
    const subject = document.querySelector("#email_subject").value;
    const body = document.querySelector("#email_body").value;

    if (!email) {
      return "example@email.com";
    }

    let result = "mailto:" + email;

    if (subject && body) {
      result =
        result +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);
    } else if (subject) {
      result = result + "?subject=" + encodeURIComponent(subject);
    } else if (body) {
      result = result + "?body=" + encodeURIComponent(body);
    }

    return result;
  }

  if (activeType === "phone") {
    const phone = document.querySelector("#phone_number").value;
    if (phone) {
      return "tel:" + phone;
    }
    return "tel:+123456789";
  }
  if (activeType === "wifi") {
    const ssid = document.querySelector("#wifi_name").value;
    const pass = document.querySelector("#wifi_password").value;
    const security = document.querySelector("#wifi_security").value;

    if (!ssid) {
      return "WIFI:T:WPA;S:MyNetwork;P:;;";
    }

    return "WIFI:T:" + security + ";S:" + ssid + ";P:" + pass + ";;";
  }

  if (activeType === "card") {
    const firstName = document.querySelector("#card_first_name")?.value || "";
    const lastName = document.querySelector("#card_last_name")?.value || "";

    if (!firstName && !lastName) {
      return "BEGIN:VCARD\nVERSION:3.0\nFN:John Doe\nEND:VCARD";
    }

    const fullName = (firstName + " " + lastName).trim();
    const phone = document.querySelector("#card_phone")?.value || "";
    const email = document.querySelector("#card_email")?.value || "";
    const company = document.querySelector("#card_company")?.value || "";
    const job = document.querySelector("#card_job")?.value || "";
    const website = document.querySelector("#card_website")?.value || "";
    const address = document.querySelector("#card_address")?.value || "";

    let vcard = "BEGIN:VCARD\nVERSION:3.0\nFN:" + fullName + "\n";
    if (lastName) {
      vcard = vcard + "N:" + lastName + ";" + firstName + ";;;\n";
    }
    if (phone) {
      vcard = vcard + "TEL:" + phone + "\n";
    }
    if (email) {
      vcard = vcard + "EMAIL:" + email + "\n";
    }
    if (company) {
      vcard = vcard + "ORG:" + company + "\n";
    }
    if (job) {
      vcard = vcard + "TITLE:" + job + "\n";
    }
    if (website) {
      vcard = vcard + "URL:" + website + "\n";
    }
    if (address) {
      vcard = vcard + "ADR:;;" + address + ";;;;\n";
    }
    vcard = vcard + "END:VCARD";
    return vcard;
  }

  if (activeType === "location") {
    const lat = document.querySelector("#location_lat").value;
    const long = document.querySelector("#location_long").value;
    if (!lat || !long) {
      return "geo:0,0";
    }
    return "geo:" + lat + "," + long;
  }

  return "https://mediproten.github.io";
}

//

qr_code.append(qr_output);

// foreground
foreground_color_picker.addEventListener("input", (e) => {
  const selected_color = e.target.value;
  foreground_color_text.style.color = selected_color;
  foreground_color_text.value = selected_color;
  update_qr();
});

foreground_color_text.addEventListener("input", (e) => {
  const selected_color = e.target.value;
  if (/^#[0-9A-F]{6}$/i.test(selected_color)) {
    foreground_color_picker.value = selected_color;
    update_qr();
  }
});

// background
background_color_picker.addEventListener("input", (e) => {
  const selected_color = e.target.value;
  background_color_text.style.color = selected_color;
  background_color_text.value = selected_color;
  update_qr();
});

background_color_text.addEventListener("input", (e) => {
  const selected_color = e.target.value;
  if (/^#[0-9A-F]{6}$/i.test(selected_color)) {
    background_color_picker.value = selected_color;
    update_qr();
  }
});

// /n
qr_style.addEventListener("change", update_qr);
corner_shape.addEventListener("change", update_qr);
dot_shape.addEventListener("change", update_qr);
output_size.addEventListener("change", update_qr);

logo_input.addEventListener("change", (e) => {
  const file = e.target.files[0];

  if (file) {
    const reader = new FileReader();
    reader.onload = (event) => {
      qr_code.update({
        image: event.target.result,
        imageOptions: {
          hideBackgroundDots: true,
          imageSize: 0.4,
          margin: 5,
        },
      });
    };
    reader.readAsDataURL(file);
  } else {
    qr_code.update({
      image: "",
    });
  }
});

// /:
function update_qr() {
  const selected_size = parseInt(output_size.value);
  const newData = getQRData();
  qr_code.update({
    width: selected_size,
    height: selected_size,
    data: newData,
    dotsOptions: {
      color: foreground_color_picker.value,
      type: qr_style.value,
    },
    backgroundOptions: {
      color: background_color_picker.value,
    },
    cornersSquareOptions: {
      color: foreground_color_picker.value,
      type: corner_shape.value,
    },
    cornersDotOptions: {
      color: foreground_color_picker.value,
      type: dot_shape.value,
    },
  });

  const downloadButtons = document.querySelectorAll(
    ".download-option, #download_all",
  );
  const statusElement = document.querySelector("#preview-status");
  const isReady = isFormFilled();

  if (isReady) {
    downloadButtons.forEach((button) => {
      button.disabled = false;
    });
    if (statusElement) {
      statusElement.innerHTML =
        '<i class="fa-regular fa-circle-check mr-1"></i> Ready';
      statusElement.style.color = "#4ade80";
    }
  } else {
    downloadButtons.forEach((button) => {
      button.disabled = true;
    });
    if (statusElement) {
      statusElement.innerHTML =
        '<i class="fa-regular fa-circle mr-1"></i> Not ready';
      statusElement.style.color = "#8d9bb3";
    }
  }
}

function isFormFilled() {
  const activeType = document.querySelector(".QR_type.active")?.dataset.type;

  if (!activeType) return false;

  if (activeType === "url") {
    return document.querySelector("#data_input").value.trim() !== "";
  }
  if (activeType === "text") {
    return document.querySelector("#text_input").value.trim() !== "";
  }
  if (activeType === "email") {
    return document.querySelector("#email_address").value.trim() !== "";
  }
  if (activeType === "phone") {
    return document.querySelector("#phone_number").value.trim() !== "";
  }
  if (activeType === "wifi") {
    return document.querySelector("#wifi_name").value.trim() !== "";
  }
  if (activeType === "card") {
    const firstName = document.querySelector("#card_first_name")?.value || "";
    const lastName = document.querySelector("#card_last_name")?.value || "";
    return firstName.trim() !== "" || lastName.trim() !== "";
  }
  if (activeType === "location") {
    const lat = document.querySelector("#location_lat").value.trim();
    const long = document.querySelector("#location_long").value.trim();
    return lat !== "" && long !== "";
  }

  return false;
}

const downloadPng = document.querySelector("#download_png");
const downloadSvg = document.querySelector("#download_svg");
const downloadPdf = document.querySelector("#download_pdf");
const downloadWebp = document.querySelector("#download_webp");
const downloadAll = document.querySelector("#download_all");

downloadPng.addEventListener("click", () => {
  qr_code.download({ name: "my-qr-code", extension: "png" });
});

downloadSvg.addEventListener("click", () => {
  qr_code.download({ name: "my-qr-code", extension: "svg" });
});

downloadPdf.addEventListener("click", () => {
  qr_code.download({ name: "my-qr-code", extension: "pdf" });
});

downloadWebp.addEventListener("click", () => {
  qr_code.download({ name: "my-qr-code", extension: "webp" });
});

downloadAll.addEventListener("click", () => {
  qr_code.download({ name: "my-qr-code", extension: "png" });
  qr_code.download({ name: "my-qr-code", extension: "svg" });
  qr_code.download({ name: "my-qr-code", extension: "pdf" });
  qr_code.download({ name: "my-qr-code", extension: "webp" });
});

const allInputs = document.querySelectorAll(
  ".input-form input, .input-form textarea, .input-form select",
);

allInputs.forEach((input) => {
  input.addEventListener("input", update_qr);
  input.addEventListener("change", update_qr);
});

update_qr();
