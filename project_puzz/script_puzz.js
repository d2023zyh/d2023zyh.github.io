(()=>{
	const PROBLEMS = [
		{
			"title" : "Problem 1 : Base-a Notation",
			"diff" : "21.33, with std.dev.=1.15",
			"prob_link" : "https://d2023zyh.github.io/project_puzz/assets/problem1.jpg",
			"solutions" : [
				{"link" : "https://chat.deepseek.com/share/2koqz6ro4imod0xqqv", "provider" : "Deepseek"}
			],
		},
		{
			"title" : "Problem 2 : Stability of the Food Web",
			"prob_link" : "https://d2023zyh.github.io/project_puzz/assets/problem2.jpg",
		},
		{
			"title" : "Problem 2+ : Stability of the Food Web EX",
			"prob_link" : "https://d2023zyh.github.io/project_puzz/assets/problem2ex.jpg",
		},
		{
			"title" : "Problem 3 : Divided by Euler's Totient Function",
			"diff" : "18.67, with std.dev.=2.52",
			"prob_link" : "https://d2023zyh.github.io/project_puzz/assets/problem3.jpg",
			"solutions" : [
				{"link" : "https://chat.deepseek.com/share/nal9qsttcd8qf4opvc", "provider" : "Deepseek"}
			],
		},
		{
			"title" : "Problem 4 : Expectation of Expression",
			"diff" : "37.67, with std.dev.=4.51",
			"prob_link" : "https://d2023zyh.github.io/project_puzz/assets/problem4.jpg",
			"solutions" : [
				{"link" : "https://chat.deepseek.com/share/opkxu6h0n9bol834a7", "provider" : "Deepseek"}
			],
		},
		{
			"title" : "Problem 5 : No Common Factor in The Permutation",
			"diff" : "80.50, with std.dev.=2.12",
			"prob_link" : "https://d2023zyh.github.io/project_puzz/assets/problem5.jpg",
			"solutions" : [
				{"link" : "https://chat.deepseek.com/share/xn0ch0r1bkkads8ytf", "provider" : "Deepseek"}
			],
		},
		{
			"title" : "Problem 5+ : No Common Factor in The Permutation EX",
			"prob_link" : "https://d2023zyh.github.io/project_puzz/assets/problem5ex.jpg",
		},
		{
			"title" : "Problem 6 : Mod of 2 Square Numbers",
			"diff" : "61.25, with std.dev.=10.69",
			"prob_link" : "https://d2023zyh.github.io/project_puzz/assets/problem6.jpg",
			"solutions" : [
				{"link" : "https://chat.deepseek.com/share/xn0ch0r1bkkads8ytf", "provider" : "Deepseek"}
			],
		},
		{
			"title" : "Problem 7 : Random Replacement of An Integer",
			"diff" : "6.00",
			"prob_link" : "https://d2023zyh.github.io/project_puzz/assets/problem7.jpg",
			"solutions" : [
				{"link" : "https://chat.deepseek.com/share/1cpuwvl3788xut2kdl", "provider" : "Deepseek"}
			],
		},
		{
			"title" : "Problem 8 : Distinct Sequence Placement",
			"prob_link" : "https://d2023zyh.github.io/project_puzz/assets/problem8.jpg",
		},
		{
			"title" : "Problem 9 : Decreasing Rational Number",
			"prob_link" : "https://d2023zyh.github.io/project_puzz/assets/problem9.jpg",
		},
	];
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
			cur_area.innerHTML += "<summary>{title}</summary>"
				.replaceAll("{title}", PROBLEMS[i]["title"]);
			if (PROBLEMS[i]["diff"]) {
				cur_area.innerHTML += "<p class=\"left\">The difficulty of this problem is {diff}</p>"
					.replaceAll("{diff}", PROBLEMS[i]["diff"]);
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
})();