class Phone {
  #password;

  constructor(brand, model, password) {
    this.brand = brand;
    this.model = model;
    this.#password = password;
    this.batteryLevel = 100;
  }

  get password() {
    return this.#password;
  }

  makeCall(number) {
    this.batteryLevel -= 5;
    return `Calling ${number}`;
  }

  charge() {
    this.batteryLevel = 100;
    return 'Phone fully charged';
  }

  unlock(password) {
    if (password === this.password) {
      return true;
    }
    return false;
  }
}

class iPhone extends Phone {
  #password;

  constructor(model, batteryLevel, numberOfCameras) {
    super('Apple', model, batteryLevel);
    this.numberOfCameras = numberOfCameras;
    this.#password;
  }

  makeCall(number) {
    return `${number} using FaceTime audio`;
  }

  faceTime(name) {
    this.batteryLevel -= 10;
    return `Facetiming ${name}`;
  }
}

// TEST YOUR CODE HERE

// DO NOT REMOVE
module.exports = { Phone, iPhone };
