"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sayHiTypes = void 0;
const graphql_1 = require("graphql");
const user_enums_1 = require("../../../common/enums/user.enums");
exports.sayHiTypes = new graphql_1.GraphQLObjectType({
    name: "sayhitype",
    fields: {
        name: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLString) },
        age: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLInt) },
        role: {
            type: new graphql_1.GraphQLEnumType({
                name: "Enum_Type",
                values: {
                    admin: { value: user_enums_1.RoleEnums.Admin },
                    user: { value: user_enums_1.RoleEnums.User },
                }
            }),
        }
    }
});
