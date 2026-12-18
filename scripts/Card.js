class Card {
  constructor(cardData, templateSelector, handleCardClick) {
    this._image = cardData.link;
    this._title = cardData.name;
    this._templateSelector = templateSelector;
    this._handleCardClick = handleCardClick;
  }

  _getTemplate() {
    const cardElement = document
      .querySelector(this._templateSelector)
      .content.querySelector(".elements__item")
      .cloneNode(true);

    return cardElement;
  }

  _likeCard() {
    this._likeButton.classList.toggle("card__like-btn_active");
  }

  _deleteCard() {
    this._element.remove();
    this._element = null;
  }

  _setEventListeners() {
    this._likeButton.addEventListener("click", () => this._likeCard());
    this._deleteButton.addEventListener("click", () => this._deleteCard());
    this._cardImage.addEventListener("click", () =>
      this._handleCardClick(this._title, this._image),
    );
  }

  generateCard() {
    this._element = this._getTemplate();
    this._cardImage = this._element.querySelector(".card__img");
    this._cardImage.alt = this._title;
    this._cardImage.src = this._image;
    this._element.querySelector(".card__name").textContent = this._title;
    this._likeButton = this._element.querySelector(".card__like-btn");
    this._deleteButton = this._element.querySelector(".card__delete-btn");
    this._setEventListeners();
    return this._element;
  }
}

export { Card };
