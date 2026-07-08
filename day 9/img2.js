   function cloneBox(box) {
      box.classList.add("disabled"); 
      const copy = box.cloneNode(true);
      copy.classList.remove("disabled");
      copy.addEventListener("click", () => cloneBox(copy));
      document.body.appendChild(copy); 
    }

    document.querySelectorAll(".box").forEach(box => {
      box.addEventListener("click", () => cloneBox(box));
    });
