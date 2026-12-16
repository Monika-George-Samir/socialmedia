"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sayHiResolver = exports.SayHiResolver = void 0;
class SayHiResolver {
    constructor() { }
    sayHiResolve(parent, args) {
        let { name, age, role } = args;
        return {
            name,
            age,
            role
        };
    }
}
exports.SayHiResolver = SayHiResolver;
exports.sayHiResolver = new SayHiResolver();
