const gazonpost = document.querySelector("#nieuwsbrief form");

gazonpost.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = gazonpost.querySelector("button");
  const status = gazonpost.querySelector('[role="status"]');
  const data = new FormData(gazonpost);
  if (button.disabled || data.get("email_address_check")) return;

  button.disabled = true;
  status.textContent = "Even geduld…";
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(gazonpost.action + "?isAjax=1", {
      method: "POST",
      body: data,
      signal: controller.signal,
    });
    const result = await response.json();
    if (response.ok && result.success) {
      gazonpost.reset();
      status.textContent = "Welkom bij Gazonpost! Je bent aangemeld.";
    } else {
      status.textContent = result.errors?.EMAIL || "Aanmelden is niet gelukt. Controleer je e-mailadres en probeer het opnieuw.";
    }
  } catch {
    status.textContent = "We konden je aanmelding niet bevestigen. ";
    const link = document.createElement("a");
    link.href = gazonpost.action;
    link.textContent = "Open het formulier bij Brevo.";
    status.append(link);
  } finally {
    clearTimeout(timer);
    button.disabled = false;
  }
});
