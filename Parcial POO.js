const autoPrincipal = {
    marca: "Mitsubishi",
    modelo: "Evolution",
    ruedas: 4,

    arrancar: function () {
        console.log(this.marca + ": Arrancó");
    },

    frenar: function () {
        console.log(this.marca + ": Frenó");
    }
};

console.log(autoPrincipal);

autoPrincipal.marca = "Honda";

console.log(autoPrincipal);


function Auto(a, b, c, d) {
    this.marca = a;
    this.modelo = b;
    this.ruedas = c;
    this.year = d;

    this.arrancar = function () {
        console.log(this.marca + ": Arrancó");
    };

    this.frenar = function () {
        console.log(this.marca + ": Frenó");
    };
}

const auto1 = new Auto("Toyota", "gt86", 4, 2021);
const auto2 = new Auto("Honda", "Civic type R", 4, 2026);
const auto3 = new Auto("Ford", "Mustang", 4, 2022);


const autos = [auto1, auto2, auto3];


auto1.arrancar();
auto1.frenar();

auto2.arrancar();
auto2.frenar();


console.log(autos);
