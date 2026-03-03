const imgForm = document.getElementById("img-form");
const imgUrlInput = document.getElementById("imgUrlInput");
const carInfoInput = document.getElementById("carInfoInput");
const imgContainer = document.getElementById("img-container");
const noImageMessage = document.getElementById("no-image-message");

document.addEventListener("DOMContentLoaded", () => {
  getCarsFromLS();
});

getCarsFromLS();

imgForm.addEventListener("submit", () => {
  const imgUrl = imgUrlInput.value;
  const carInfo = carInfoInput.value;

  if (imgUrl && carInfo) {
    const newCar = {
      id: Date.now(),
      makeModel: carInfo,
      image: imgUrl,
    };

    addCarToLS(newCar);
  }
});

function showCar(car) {
  const imgCard = document.createElement("div");
  imgCard.classList.add(
    "overflow-hidden",
    "rounded-sm",
    "shadow-xl",
    "md:w-full",
    "w-full",
    "relative",
  );

  imgCard.innerHTML = `
            <button id="delete-btn" class="absolute top-3 right-3 w-8 h-8 text-center border-2 border-black rounded-full bg-white cursor-pointer delete-btn hover:bg-black hover:text-white transition duration-300 ease-in">
              <i class="fas fa-times"></i>
            </button>

            <a href="${car.image}" id="delete-btn" class="absolute top-3 left-3 px-3 py-1 text-center border-2 border-black rounded-sm bg-white cursor-pointer delete-btn hover:bg-black hover:text-white transition duration-300 ease-in text-sm font-medium" target="_blank">
              View Full Image
            </a>
            <div class="h-[250px] overflow-hidden flex">
              <img
                class="w-full self-end"
                src="${car.image}"
                alt="Image of ${car.makeModel}"
              />
            </div>
            <div class="flex items-center justify-center p-2">
              <h3 class="text-md font-semibold">${car.makeModel}</h3>
            </div>
  `;

  const deleteBtn = imgCard.querySelector(".delete-btn");
  deleteBtn.addEventListener("click", () => {
    removeCarLS(car.id);
    imgCard.remove();
    location.reload();
  });

  const carImg = imgCard.querySelector("img");

  imgContainer.appendChild(imgCard);
}

function getCarsFromLS() {
  imgContainer.innerHTML = "";

  const cars = JSON.parse(localStorage.getItem("cars")) || [];

  if (cars.length === 0 && noImageMessage.classList.contains("hidden")) {
    noImageMessage.classList.remove("hidden");
  } else {
    noImageMessage.classList.add("hidden");
    cars.forEach((car) => {
      showCar(car);
    });
  }
  return cars;
}

function addCarToLS(newCar) {
  let cars = JSON.parse(localStorage.getItem("cars")) || [];
  cars.push(newCar);
  localStorage.setItem("cars", JSON.stringify(cars));
  showCar(newCar);
}

function removeCarLS(id) {
  let cars = JSON.parse(localStorage.getItem("cars")) || [];
  const updatedCars = cars.filter((car) => id != car.id);
  localStorage.setItem("cars", JSON.stringify(updatedCars));
}
