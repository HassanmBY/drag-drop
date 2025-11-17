const blocks = document.querySelectorAll(".bloc");
const zones = document.querySelectorAll(".zone");
const droppedElementZone = document.querySelector("#dropped-element-zone");

let dragElement = null;

function makeDraggable(element) {
	element.setAttribute("draggable", true);

	element.addEventListener("dragstart", e => {
		dragElement = e.target;
		e.target.classList.add("active");
		e.dataTransfer.effectAllowed = "copy";
	});

	element.addEventListener("dragend", e => {
		element.classList.remove("active");
	});
}

blocks.forEach(block => {
	makeDraggable(block);
});

zones.forEach(zone => {
	zone.addEventListener("dragover", e => {
		e.preventDefault();
		zone.classList.add("active");
		dragElement.classList.remove("active");
	});

	zone.addEventListener("drop", e => {
		e.preventDefault();
		const cloned = dragElement.cloneNode(true);
		makeDraggable(cloned);
		zone.appendChild(cloned);
		zone.classList.remove("active");
		cloned.classList.remove("active");
		droppedElementZone.innerHTML =
			dragElement.innerHTML + " in zone " + zone.dataset.zone;
		dragElement = null;
	});
});
