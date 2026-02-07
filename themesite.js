<script>
  function toggleTheme() {
    const html = document.documentElement;
    const theme = html.getAttribute("data-bs-theme");

    html.setAttribute(
      "data-bs-theme",
      theme === "dark" ? "light" : "dark"
    );
  }
</script>
