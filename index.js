function person(name, city) {
    this.name = name;
    this.city = city;
}

const p1 = new person('yapapa cat', 'home');
const p2 = new person('huh cat', 'home also');

p1.get = function() {
    return this.name + " " + this.city;
}

console.log(p1.get())