"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.schema = void 0;
const graphql_1 = require("graphql");
const gql_auth_1 = require("../auth/gql/gql.auth");
const query = new graphql_1.GraphQLObjectType({
    name: "Root_Query",
    fields: {
        ...gql_auth_1.gqlAuth.registerQuery()
    },
});
exports.schema = new graphql_1.GraphQLSchema({ query });
