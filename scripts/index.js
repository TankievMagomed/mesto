import { initialCards, validationConfig } from "./constants.js";
import { Card } from "./Card.js";
import { FormValidator } from "./FormValidator.js";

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
const cardTemplateSelector = "#card";
const addCardPopup = document.querySelector("#card-form");
const formCardPopup = addCardPopup.querySelector(".popup__container");
const inputNameCard = addCardPopup.querySelector("#card-name");
const inputLinkCard = addCardPopup.querySelector("#card-link");
const cardsContainer = document.querySelector(".elements__items");
const fullImagePopup = document.querySelector("#image-full");
const fullImage = fullImagePopup.querySelector(".popup__full-image");
const captionImage = fullImagePopup.querySelector(".popup__caption");
const popups = document.querySelectorAll(".popup");

const escapeKey = "Escape";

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
  profileFormValidator.resetValidation();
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
  cardFormValidator.resetValidation();
  openPopup(addCardPopup);
}

function createCard(data) {
  const card = new Card(data, cardTemplateSelector, openFullImagePopup);
  const cardElement = card.generateCard();
  return cardElement;
}

function openFullImagePopup(name, link) {
  fullImage.src = link;
  fullImage.alt = name;
  captionImage.textContent = name;
  openPopup(fullImagePopup);
}

initialCards.forEach((item) => {
  cardsContainer.append(createCard(item));
});

//Добавление новой карточки

function handleNewCardSubmit(evt) {
  evt.preventDefault();
  cardsContainer.prepend(
    createCard({ name: inputNameCard.value, link: inputLinkCard.value }),
  );
  closePopup(addCardPopup);
}

//=========================Слушатели=================//

editProfileButton.addEventListener("click", openProfileForm);
formProfilePopup.addEventListener("submit", handleProfileFormSubmit);
addCardButton.addEventListener("click", openAddCardForm);
formCardPopup.addEventListener("submit", handleNewCardSubmit);
popups.forEach((popup) => {
  popup.addEventListener("mousedown", closePopupByOverlay);
});

//============Form Validate===========//
const profileFormValidator = new FormValidator(
  validationConfig,
  formProfilePopup,
);

profileFormValidator.enableValidation();

const cardFormValidator = new FormValidator(validationConfig, formCardPopup);

cardFormValidator.enableValidation();
