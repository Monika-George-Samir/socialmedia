"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gqlAuth = void 0;
const auth_types_gql_1 = require("./auth.types.gql");
const auth_args_gql_1 = require("./auth.args.gql");
const auth_resolver_1 = require("./auth.resolver");
class GqlAuth {
    constructor() { }
    registerQuery() {
        return {
            sayHi: {
                type: auth_types_gql_1.sayHiTypes,
                args: auth_args_gql_1.sayHiArgs,
                resolve: auth_resolver_1.sayHiResolver.sayHiResolve
            }
        };
    }
}
exports.gqlAuth = new GqlAuth();
