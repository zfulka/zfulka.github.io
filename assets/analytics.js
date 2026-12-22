
(function () {
  function cleanLabel(value) {
    return (value || "").toString().trim().slice(0, 140);
  }

  function track(eventName, props) {
    try {
      if (window.clarity) {
        window.clarity("event", eventName);
      }
    } catch (e) {
      // Analytics must never break the website.
    }

    try {
      window.zfAnalyticsEvents = window.zfAnalyticsEvents || [];
      window.zfAnalyticsEvents.push({
        event: eventName,
        props: props || {},
        time: new Date().toISOString()
      });
    } catch (e) {}
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest ? event.target.closest("a") : null;
    if (!link) return;

    var href = link.getAttribute("href") || "";
    var text = cleanLabel(link.textContent);
    var path = window.location.pathname;

    if (href.indexOf("mailto:") === 0) {
      track("Contact Email Click", { page: path, label: text });
      return;
    }
    if (href.indexOf("tel:") === 0) {
      track("Phone Click", { page: path, label: text });
      return;
    }
    if (href.indexOf("linkedin.com") !== -1) {
      track("LinkedIn Click", { page: path, label: text });
      return;
    }
    if (href.indexOf("d1cvjk3uz0a1k2.cloudfront.net") !== -1) {
      track("Toola Live App Click", { page: path, label: text });
      return;
    }
    if (/\.pdf($|[?#])/i.test(href)) {
      track("PDF Download Click", { page: path, file: href, label: text });
      return;
    }
    if (/request|poptavka/i.test(href)) {
      track("Request Form Open", { page: path, target: href, label: text });
      return;
    }
    if (/strategic-asset|asset-decision|developer-bim|asset-data|carbon-lifecycle|energy-resilience|rd-project|vyzkumne-projekty|toola-ontology-lab|toola-ontologie-lab|public-bridge-passporting|pasportizace-mostu|flatbim-fullbim|carbon-energy-resilience/i.test(href)) {
      track("Service Detail Click", { page: path, target: href, label: text });
      return;
    }
  });

  document.addEventListener("submit", function (event) {
    var form = event.target;
    if (!form || !form.matches || !form.matches("form[data-track-form]")) return;
    var service = "";
    try {
      var field = form.querySelector("[name='service']");
      service = field ? field.value : "";
    } catch (e) {}
    track("Request Form Submit", {
      page: window.location.pathname,
      service: cleanLabel(service)
    });
  });
})();
