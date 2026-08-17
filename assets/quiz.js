/* Reusable quiz widget. Use on any lesson page:
   <div class="quiz">
     <div class="q" data-answer="2">
       <p class="prompt">Question</p>
       <button class="opt">Option A</button>
       <button class="opt">Option B</button>
       <button class="opt">Option C</button>
       <p class="explain">Explanation shown after answering.</p>
     </div>
   </div>
   data-answer is the zero-based index of the correct option. */
(function () {
  function wire(q) {
    var options = q.querySelectorAll(".opt");
    var answer = parseInt(q.getAttribute("data-answer"), 10);
    options.forEach(function (opt, i) {
      opt.addEventListener("click", function () {
        if (q.classList.contains("done")) return;
        q.classList.add("done");
        options.forEach(function (o, j) {
          if (j === answer) o.classList.add("correct");
          else if (j === i) o.classList.add("wrong");
          o.disabled = true;
        });
      });
    });
  }
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".quiz .q").forEach(wire);
  });
})();
