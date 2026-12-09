import { initialCards, validationConfig } from "./constants.js";
import { enableValidation, resetValidation } from "./validate.js";

const editProfileButton = document.querySelector(".profile__edit-btn");
const addCardButton = document.querySelector(".profile__add-btn");
const closeButtons = document.querySelectorAll(".popup__btn-close");
const editProfilePopup = document.querySelector("#profile-form");
const formProfilePopup = editProfilePopup.querySelector(".popup__container");
const inputNameProfile = formProfilePopup.querySelector("#profile-name");
const inputDescriptionProfile = formProfilePopup.querySelector(
  "#profile-description",
);
const profileSection = document.querySelector(".profile");
const profileName = profileSection.querySelector(".profile__name");
const profileDescription = profileSection.querySelector(
  ".profile__description",
);
const addCardPopup = document.querySelector("#card-form");
const formCardPopup = addCardPopup.querySelector(".popup__container");
const inputNameCard = addCardPopup.querySelector("#card-name");
const inputLinkCard = addCardPopup.querySelector("#card-link");
const cardsContainer = document.querySelector(".elements__items");
const cardTemplate = document.querySelector("#card").content;
const fullImagePopup = document.querySelector("#image-full");
const fullImage = fullImagePopup.querySelector(".popup__full-image");
const captionImage = fullImagePopup.querySelector(".popup__caption");
const popups = document.querySelectorAll(".popup");

const escapeKey = "Escape";

//Функции открытия и закрытия попапов

function openPopup(popup) {
  popup.classList.add("popup_opened");
  document.addEventListener("keydown", closePopupByEscape);
}

function closePopup(popup) {
  popup.classList.remove("popup_opened");
  document.removeEventListener("keydown", closePopupByEscape);
}

closeButtons.forEach((button) => {
  const popup = button.closest(".popup");
  button.addEventListener("click", () => closePopup(popup));
});

//=====================================Edit profile======================//

//Открытие попапа для изменения профиля

function openProfileForm() {
  inputNameProfile.value = profileName.textContent;
  inputDescriptionProfile.value = profileDescription.textContent;
  resetValidation(formProfilePopup, validationConfig);
  openPopup(editProfilePopup);
}

//Редактирование профиля
function handleProfileFormSubmit(evt) {
  evt.preventDefault();
  profileName.textContent = inputNameProfile.value;
  profileDescription.textContent = inputDescriptionProfile.value;

  closePopup(editProfilePopup);
}

//=====================================Add card=======================//

function openAddCardForm() {
  formCardPopup.reset();
  resetValidation(formCardPopup, validationConfig);
  openPopup(addCardPopup);
}

function likeCard(evt) {
  evt.target.classList.toggle("card__like-btn_active");
}

function deleteCard(evt) {
  evt.target.closest(".elements__item").remove();
}

function createCard({ name, link }) {
  const card = cardTemplate.querySelector(".elements__item").cloneNode(true);
  const cardImg = card.querySelector(".card__img");
  cardImg.alt = name;
  cardImg.src = link;
  card.querySelector(".card__name").textContent = name;

  const likeButton = card.querySelector(".card__like-btn");
  likeButton.addEventListener("click", likeCard);

  const deleteCardButton = card.querySelector(".card__delete-btn");
  deleteCardButton.addEventListener("click", deleteCard);

  cardImg.addEventListener("click", () => openFullImagePopup(cardImg));

  return card;
}

//Добавление новой карточки

function handleNewCardSubmit(evt) {
  evt.preventDefault();
  cardsContainer.prepend(
    createCard({ name: inputNameCard.value, link: inputLinkCard.value }),
  );
  closePopup(addCardPopup);
}

//======================Full image====================//

function openFullImagePopup(image) {
  const imageAlt = image.alt;
  fullImage.src = image.src;
  fullImage.alt = imageAlt;
  captionImage.textContent = imageAlt;
  openPopup(fullImagePopup);
}

initialCards.forEach((cardData) => {
  cardsContainer.append(createCard(cardData));
});

//======================Закрытие кликом на любом месте==============//

function closePopupByOverlay(evt) {
  const popupActive = evt.target;
  if (popupActive === evt.currentTarget) {
    closePopup(popupActive);
  }
}

//======================Закрытие на Escape==============//

function closePopupByEscape(evt) {
  if (evt.key === escapeKey) {
    const popupActive = document.querySelector(".popup_opened");
    closePopup(popupActive);
  }
}

//=========================Слушатели=================//

editProfileButton.addEventListener("click", openProfileForm);
formProfilePopup.addEventListener("submit", handleProfileFormSubmit);
addCardButton.addEventListener("click", openAddCardForm);
formCardPopup.addEventListener("submit", handleNewCardSubmit);
popups.forEach((popup) => {
  popup.addEventListener("mousedown", closePopupByOverlay);
});

enableValidation(validationConfig);
