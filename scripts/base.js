const blocks = document.querySelectorAll(".bloc");
const zones = document.querySelectorAll(".zone");
const droppedElementZone = document.querySelector("#dropped-element-zone");

let dragElement = null;

blocks.forEach(block => {
	block.setAttribute("draggable", true);

	block.addEventListener("dragstart", e => {
		dragElement = e.target;
		e.target.classList.add("active");
		e.dataTransfer.effectAllowed = "move";
	});
});

zones.forEach(zone => {
	zone.addEventListener("dragover", e => {
		e.preventDefault();
		zone.classList.add("active");
	});

	zone.addEventListener("drop", e => {
		e.preventDefault();
		zone.appendChild(dragElement);
		zone.classList.remove("active");
		dragElement.classList.remove("active");
		droppedElementZone.innerHTML =
			dragElement.innerHTML + " in zone " + zone.dataset.zone;
		dragElement = null;
	});
});
