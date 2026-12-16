import { openPopup, fullImage, captionImage, fullImagePopup } from "./index.js";

class Card {
  constructor(cardData, templateId) {
    this._image = cardData.link;
    this._description = cardData.name;
    this._title = cardData.name;
    this._templateId = templateId;
  }

  _getTemplate() {
    const cardElement = document
      .querySelector(this._templateId)
      .content.querySelector(".card")
      .cloneNode(true);

    return cardElement;
  }

  _likeCard(evt){
    evt.target.classList.toggle("card__like-btn_active");
  }
  _deleteCard(){
    this._element.remove();
  }
  _openFullImagePopup(image){
    const imageAlt = image.alt;
  fullImage.src = image.src;
  fullImage.alt = imageAlt;
  captionImage.textContent = imageAlt;
  openPopup(fullImagePopup);

  }
  _setEventListeners(cardImage){
    this._likeButton.addEventListener("click", (evt) => this._likeCard(evt));
    this._deleteButton.addEventListener("click", () => this._deleteCard());
    cardImage.addEventListener("click", () => this._openFullImagePopup(cardImage));
  }
  generateCard() {
    this._element = this._getTemplate();
    this._cardImage = this._element.querySelector(".card__img");
    this._cardImage.alt = this._description;
    this._cardImage.src = this._image;
    this._element.querySelector(".card__name").textContent = this._title;
    this._likeButton = this._element.querySelector(".card__like-btn");
    this._deleteButton = this._element.querySelector(".card__delete-btn");
    this._setEventListeners(this._cardImage);
    return this._element;
  }
}

export { Card };
