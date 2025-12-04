function insertShoppingTab() {
  const searchInput = document.querySelector('input[name="q"]');
  const tabList = document.querySelector('div[role="list"]');
  if (!tabList || !searchInput) {
    return false;
  }

  // Prevent duplicate tab insertion by checking for a listitem with inner text "Shopping"
  const existingTab = Array.from(tabList.querySelectorAll('div[role="listitem"]')).find(
    (div) => div.textContent.trim() === "Shopping"
  );
  if (existingTab) {
    return true;
  }

  const tabDiv = document.createElement("div");
  tabDiv.setAttribute("role", "listitem");
  tabDiv.setAttribute("data-hveid", "SHOPPINGTAB");
  tabDiv.setAttribute("data-ved", "0ahUKEwiE-ZKVrKORAxXQW0EAHbM2JBUQSHOPPING");

  const shoppingTab = document.createElement("a");
  shoppingTab.setAttribute("jsname", "pxBnId");
  shoppingTab.className = "C6AK7c";
  shoppingTab.style.cursor = "pointer";
  shoppingTab.setAttribute("jsaction", "");
  shoppingTab.setAttribute("data-hveid", "SHOPPINGTAB");
  shoppingTab.setAttribute("data-ved", "0ahUKEwiE-ZKVrKORAxXQW0EAHbM2JBUQSHOPPING");

  shoppingTab.addEventListener("click", function (e) {
    e.preventDefault();
    const searchValue = searchInput.value;
    const shoppingURL = `https://www.google.com/search?udm=28&q=${encodeURIComponent(searchValue)}`;
    console.log(`[ShoppingTabExtension] Shopping tab clicked. Redirecting to: ${shoppingURL}`);
    window.location.href = shoppingURL;
  });

  const innerDiv = document.createElement("div");
  innerDiv.setAttribute("jsname", "xBNgKe");
  innerDiv.className = "mXwfNd";
  const span = document.createElement("span");
  span.className = "R1QWuf";
  span.textContent = "Shopping";

  innerDiv.appendChild(span);
  shoppingTab.appendChild(innerDiv);
  tabDiv.appendChild(shoppingTab);

  // Insert at position 1 (after the first child)
  if (tabList.children.length > 0) {
    tabList.insertBefore(tabDiv, tabList.children[2]);
  } else {
    tabList.appendChild(tabDiv);
  }

  console.log("[ShoppingTabExtension] Shopping tab inserted at position 1");
  return true;
}

function waitForTabList() {
  const interval = setInterval(() => {
    if (insertShoppingTab()) {
      clearInterval(interval);
    }
  }, 300);
}

waitForTabList();
