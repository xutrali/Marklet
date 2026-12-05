javascript:
(() => {
  const ID = "bookmarklet";
  const old = document.getElementById(ID);
  if (old) {
    old.remove();
    return;
  }
alert("Bookmarklet Init!");
})();