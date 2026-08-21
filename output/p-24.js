"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getWeatherAdvice(weather) {
    if (weather === "sunny") {
        return `Wear sunscreen`;
    }
    else if (weather === "rainy") {
        return `Carry an umbrella`;
    }
    else {
        return `Bring a light jacket`;
    }
}
console.log(getWeatherAdvice("rainy"));
//# sourceMappingURL=p-24.js.map