(() => {
	var PROBLEMS = [];
	fetch("https://d2023zyh.github.io/project_puzz/problems.json").then(value => {return value.json()}).then(parsed => {PROBLEMS = parsed}).then(_ => {

	const TOTAL_PROB = PROBLEMS.length;
	const TOTAL_PAGE = Math.ceil(TOTAL_PROB/5);

	var tot_page     = document.getElementById("tot_page")
	var page_input   = document.getElementById("page_input");
	var page_confirm = document.getElementById("page_confirm");
	var prob_load 	 = document.getElementById("prob_load");
	var feedback     = document.getElementById("feedback");
	
	tot_page.innerText = TOTAL_PAGE;
	page_input.max = TOTAL_PAGE;

	page_confirm.addEventListener("click", () => {
		prob_load.innerHTML = "";
		if (!page_input.value) {
			feedback.style.color   = "#ff0000";
			feedback.style.display = "block";
			feedback.innerText     = "Please Input Page";
			page_input.focus();

			return ;
		}
		if (!page_input.checkValidity()) {
			feedback.style.color   = "#ff0000";
			feedback.style.display = "block";
			feedback.innerText     = "Invalid Page";
			page_input.focus();

			return ;
		}
		feedback.style.color   = "#00ff00";
		feedback.style.display = "block";
		feedback.innerText     = "Successfully Loaded!";

		
		var start_item = page_input.value*5 - 5;
		var end_item   = Math.min(page_input.value*5, TOTAL_PROB);
		for (i=start_item;i<end_item;i++) {
			prob_load.innerHTML += "<details id=\"prob_display{id}\" class=\"prob\"></details><br />".replaceAll("{id}", i);
		}
		for (i=start_item;i<end_item;i++) {
			var cur_area = document.getElementById("prob_display{id}".replaceAll("{id}", i));
			cur_area.innerHTML += "<summary>Problems {realid} : {title}</summary>"
				.replaceAll("{realid}", PROBLEMS[i]["id"])
				.replaceAll("{title}", PROBLEMS[i]["title"]);
			if (PROBLEMS[i]["diff"]) {
				cur_area.innerHTML += "<p class=\"left\">The difficulty of this problem is {avg}, with std.dev. = {stddev}</p>"
					.replaceAll("{avg}", PROBLEMS[i]["diff"]["avg"])
					.replaceAll("{stddev}", PROBLEMS[i]["diff"]["stddev"]);
			}
			cur_area.innerHTML += "<p class=\"left\"><a href=\"{link}\">Click here to view this problem.</a></p>"
				.replaceAll("{link}", PROBLEMS[i]["prob_link"]);
			if (!PROBLEMS[i]["solutions"]) {
				cur_area.innerHTML += "<p class=\"left\">Currently, there's no known solutions.</p>";
			}
			else {
				var tot_sol = PROBLEMS[i]["solutions"].length;
				for (j=0;j<tot_sol;j++) {
					cur_area.innerHTML += "<p class=\"left\"><a href=\"{link}\">Solution {id} by {provider}</a></p>"
						.replaceAll("{link}", PROBLEMS[i]["solutions"][j]["link"])
						.replaceAll("{id}", j+1)
						.replaceAll("{provider}", PROBLEMS[i]["solutions"][j]["provider"]);
				}
			}					
		}
	}); 
	});
})();
