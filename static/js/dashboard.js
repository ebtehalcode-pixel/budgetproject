// file: static/js/dashboard.js

document.addEventListener("DOMContentLoaded", () => {
	const mainTabButtons = document.querySelectorAll(".main-tab-button");
	const subTabContainers = document.querySelectorAll(".sub-tabs-container");

	if (!mainTabButtons.length || !subTabContainers.length) {
		return;
	}

	const activateMainTab = (targetName) => {
		mainTabButtons.forEach((button) => {
			button.classList.toggle("active", button.dataset.mainTab === targetName);
		});

		subTabContainers.forEach((container) => {
			container.classList.toggle("active", container.dataset.subTabs === targetName);
		});
	};

	mainTabButtons.forEach((button) => {
		button.addEventListener("click", () => {
			activateMainTab(button.dataset.mainTab);
		});
	});

	activateMainTab("project-budget");
});
