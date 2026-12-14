/* DPG Media privacy gate: runs in the page context, loaded by 5_clickHandler.js.
   The gate drops clicks that are not isTrusted, so call its click handlers directly. */

(function () {
  let attempts = 0;
  const timer = setInterval(function () {
    if (++attempts > 100) return clearInterval(timer);

    const host = Array.prototype.find.call(
      document.querySelectorAll("div"),
      function (el) {
        return el.shadowRoot && el.shadowRoot.getElementById("pg-modal");
      }
    );
    if (!host) return;
    const root = host.shadowRoot;

    const saveButton = root.getElementById("pg-save-preferences-btn");
    if (saveButton && saveButton.__click) {
      const socialMediaToggle = root.querySelector(
        "#purpose-row-SOCIAL_MEDIA #toggle input[type='checkbox']"
      );
      if (socialMediaToggle && !socialMediaToggle.checked) {
        socialMediaToggle.checked = true;
        socialMediaToggle.dispatchEvent(new Event("change", { bubbles: true }));
      }
      clearInterval(timer);
      setTimeout(function () {
        saveButton.__click();
      }, 100);
      return;
    }

    const configureButton = root.getElementById("pg-configure-btn");
    if (configureButton && configureButton.__click) configureButton.__click();
  }, 200);
})();
